"""Protege o registro versionado do service worker.

O Cloudflare Pages serve `.js` sem hash no nome com `Cache-Control: max-age=14400`
(Browser Cache TTL da zona) e sobrescreve o `no-cache` do `_headers` — medido em
produção em 09/12/2026: `/assets/*`, cujo nome tem hash, mantém o valor
declarado; `/sw.js` sai com 14400. Por isso o registro usa
`sw.js?v=<hash do conteúdo>`: um service worker alterado chega por uma URL nova,
sem esperar o TTL do edge expirar.
"""

from __future__ import annotations

import hashlib
import shutil
import subprocess
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ASSET_CACHE = ROOT / "src" / "lib" / "assetCache.ts"
VITE_CONFIG = ROOT / "vite.config.ts"
SW_ENV = ROOT / "src" / "sw-env.d.ts"
SW_SCRIPT = ROOT / "scripts" / "sw_version.mjs"


def node_sw_version(argument: str) -> str:
    """Roda `swVersion` real do script de build e devolve o valor impresso."""
    node = shutil.which("node")
    if not node:
        raise unittest.SkipTest("node indisponível para exercitar scripts/sw_version.mjs")
    code = (
        'import { swVersion } from "./scripts/sw_version.mjs";'
        f"console.log(swVersion({argument}));"
    )
    result = subprocess.run(
        [node, "--input-type=module", "-e", code],
        cwd=ROOT,
        capture_output=True,
        text=True,
        timeout=60,
    )
    if result.returncode != 0:
        raise AssertionError(f"node falhou ao rodar swVersion: {result.stderr.strip()}")
    return result.stdout.strip()


class TestServiceWorkerVersionado(unittest.TestCase):
    def setUp(self) -> None:
        self.asset_cache = ASSET_CACHE.read_text(encoding="utf-8")
        self.vite_config = VITE_CONFIG.read_text(encoding="utf-8")

    def test_registro_usa_query_com_hash(self) -> None:
        self.assertIn("sw.js?v=${__SW_VERSION__}", self.asset_cache)
        self.assertNotIn(
            "BASE_URL}sw.js`",
            self.asset_cache,
            "registro sem versão volta a pegar o sw.js cacheado por 4 h no edge",
        )

    def test_build_injeta_o_hash_do_sw(self) -> None:
        self.assertIn("__SW_VERSION__", self.vite_config)
        self.assertIn("swVersion(", self.vite_config)
        self.assertIn("./public/sw.js", self.vite_config)
        self.assertIn("__SW_VERSION__", SW_ENV.read_text(encoding="utf-8"))

    def test_hash_bate_com_o_sha256_do_arquivo(self) -> None:
        conteudo = (ROOT / "public" / "sw.js").read_bytes()
        esperado = hashlib.sha256(conteudo).hexdigest()[:8]
        literal = '"' + conteudo.decode("utf-8").replace("\\", "\\\\").replace('"', '\\"').replace("\n", "\\n") + '"'
        self.assertEqual(node_sw_version(literal), esperado)

    def test_hash_muda_quando_o_sw_muda(self) -> None:
        self.assertNotEqual(node_sw_version('"conteudo-a"'), node_sw_version('"conteudo-b"'))


if __name__ == "__main__":
    unittest.main()
