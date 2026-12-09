from __future__ import annotations

import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
HEADERS = ROOT / "public" / "_headers"
WORKFLOW = ROOT / ".github" / "workflows" / "deploy.yml"


def parse_headers(text: str) -> dict[str, dict[str, str]]:
    """Parse do formato _headers do Cloudflare Pages (bloco = linha sem indent)."""
    sections: dict[str, dict[str, str]] = {}
    current: str | None = None
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("#"):
            continue
        if not raw.startswith((" ", "\t")):
            current = line
            sections.setdefault(current, {})
            continue
        if current is None:
            continue
        key, sep, value = line.partition(":")
        if not sep:
            continue
        sections[current][key.strip().lower()] = value.strip()
    return sections


class TestSecurityHeaders(unittest.TestCase):
    def setUp(self) -> None:
        self.sections = parse_headers(HEADERS.read_text(encoding="utf-8"))
        self.global_headers = self.sections.get("/*")

    def test_global_block_exists(self) -> None:
        self.assertIn(
            "/*",
            self.sections,
            "public/_headers precisa de um bloco /* para valer em toda a superfície",
        )

    def test_csp_baseline(self) -> None:
        csp = self.global_headers.get("content-security-policy", "")
        self.assertTrue(csp, "CSP ausente no bloco /*")
        directives: dict[str, list[str]] = {}
        for part in csp.split(";"):
            tokens = part.split()
            if tokens:
                directives[tokens[0]] = tokens[1:]
        self.assertEqual(directives.get("default-src"), ["'self'"])
        self.assertIn("'self'", directives.get("script-src", []))
        self.assertIn(
            "https://lagrimante.com.br",
            directives.get("script-src", []),
            "ticker assinado carrega lagrimante-projects.js de lagrimante.com.br",
        )
        self.assertIn(
            "https://lagrimante.com.br",
            directives.get("img-src", []),
            "logos do ticker vêm de lagrimante.com.br",
        )
        self.assertIn("'self'", directives.get("img-src", []))
        self.assertEqual(directives.get("frame-ancestors"), ["'none'"])
        self.assertEqual(directives.get("base-uri"), ["'self'"])
        self.assertEqual(directives.get("object-src"), ["'none'"])
        self.assertEqual(directives.get("form-action"), ["'self'"])
        self.assertIn("'self'", directives.get("font-src", []))
        self.assertIn("'self'", directives.get("connect-src", []))

    def test_csp_sem_unsafe_eval(self) -> None:
        csp = self.global_headers.get("content-security-policy", "")
        self.assertNotIn("'unsafe-eval'", csp)

    def test_hsts(self) -> None:
        value = self.global_headers.get("strict-transport-security", "")
        match = re.search(r"max-age=(\d+)", value)
        self.assertIsNotNone(match, "HSTS ausente ou sem max-age")
        self.assertGreaterEqual(int(match.group(1)), 31536000)
        self.assertNotIn("preload", value.lower())

    def test_nosniff(self) -> None:
        self.assertEqual(self.global_headers.get("x-content-type-options"), "nosniff")

    def test_frame_options(self) -> None:
        self.assertEqual(self.global_headers.get("x-frame-options"), "DENY")

    def test_permissions_policy(self) -> None:
        value = self.global_headers.get("permissions-policy", "")
        self.assertTrue(value, "Permissions-Policy ausente")
        for feature in ("camera=()", "microphone=()", "geolocation=()"):
            self.assertIn(feature, value)

    def test_referrer_policy(self) -> None:
        self.assertEqual(
            self.global_headers.get("referrer-policy"), "strict-origin-when-cross-origin"
        )

    def test_regras_de_cache_preservadas(self) -> None:
        for pattern in ("/assets/*", "/heroes/*", "/teamups/*", "/rankings/*", "/sw.js"):
            self.assertIn(pattern, self.sections, f"bloco {pattern} sumiu do _headers")

    def test_sw_nao_cacheavel(self) -> None:
        sw = self.sections.get("/sw.js", {})
        cache = sw.get("cache-control", "")
        # `no-cache` é reescrito para `max-age=14400` pelo Pages (Browser Cache
        # TTL da zona); `no-store` não deixa max-age para elevar.
        self.assertIn("no-store", cache, f"/sw.js precisa de Cache-Control no-store (hoje: {cache!r})")
        self.assertNotIn("max-age", cache, "max-age em /sw.js é sobrescrito pelo Pages")
        self.assertEqual(sw.get("service-worker-allowed"), "/")


class TestWorkflowPins(unittest.TestCase):
    def setUp(self) -> None:
        self.text = WORKFLOW.read_text(encoding="utf-8")

    def test_actions_pinadas_por_sha(self) -> None:
        uses = re.findall(r"uses:\s*([^\s#]+)", self.text)
        self.assertTrue(uses, "nenhum uses: encontrado no deploy.yml")
        for ref in uses:
            name, _, version = ref.partition("@")
            self.assertRegex(
                version,
                r"^[0-9a-f]{40}$",
                f"{name}@{version} deveria estar pinada por SHA de 40 hex",
            )

    def test_wrangler_versao_exata(self) -> None:
        match = re.search(r"npm install -g wrangler@([^\s]+)", self.text)
        self.assertIsNotNone(match, "instalação do wrangler não encontrada")
        self.assertRegex(match.group(1), r"^\d+\.\d+\.\d+$")


if __name__ == "__main__":
    unittest.main()
