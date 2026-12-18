from __future__ import annotations

import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WORKFLOW = ROOT / ".github" / "workflows" / "deploy.yml"
DAILY = ROOT / "scripts" / "daily_run.sh"

PY_TESTS = "python3 -m unittest discover -s tests"
VITEST = "npm test"
HEROES_CHECK = "npm run heroes:index:check"
BUILD = "npm run build"


def _pos(text: str, needle: str) -> int:
    pos = text.find(needle)
    if pos < 0:
        raise AssertionError(f"não encontrado: {needle!r}")
    return pos


class TestDeployGate(unittest.TestCase):
    """Contrato do gate: deploy e push diário só passam com as suítes rodando."""

    def setUp(self) -> None:
        self.text = WORKFLOW.read_text(encoding="utf-8")
        self.daily = DAILY.read_text(encoding="utf-8")

    def test_workflow_roda_testes_python(self) -> None:
        self.assertIn(
            PY_TESTS,
            self.text,
            "deploy.yml precisa rodar os testes Python (tests/) antes do build",
        )

    def test_workflow_roda_vitest(self) -> None:
        self.assertRegex(
            self.text,
            r"(?m)^\s*(-\s*)?run:\s*(npm test|npm run test)\s*$",
            "deploy.yml precisa rodar `npm test` (vitest) antes do build",
        )

    def test_workflow_roda_heroes_index_check(self) -> None:
        self.assertIn(
            HEROES_CHECK,
            self.text,
            "deploy.yml precisa rodar `npm run heroes:index:check` antes do build",
        )

    def test_gates_vem_antes_do_build(self) -> None:
        build = _pos(self.text, f"run: {BUILD}")
        for cmd in (PY_TESTS, VITEST, HEROES_CHECK):
            self.assertLess(
                _pos(self.text, cmd),
                build,
                f"{cmd!r} precisa rodar antes de {BUILD!r}",
            )

    def test_nenhum_gate_ignora_falha(self) -> None:
        self.assertNotIn(
            "continue-on-error",
            self.text,
            "gate com continue-on-error não bloqueia o deploy",
        )
        for line in self.text.splitlines():
            if any(cmd in line for cmd in (PY_TESTS, VITEST, HEROES_CHECK)):
                self.assertNotRegex(line, r"\|\|\s*true", f"falha engolida em: {line!r}")

    def test_deploy_espera_o_gate(self) -> None:
        deploy = _pos(self.text, "wrangler pages deploy")
        self.assertGreater(deploy, _pos(self.text, f"run: {BUILD}"))
        self.assertNotIn("if: always()", self.text)

    def test_daily_run_roda_vitest_e_heroes_check(self) -> None:
        decision = _pos(self.daily, "# --- decisão")
        for cmd in (VITEST, HEROES_CHECK):
            pos = _pos(self.daily, cmd)
            self.assertLess(pos, decision, f"{cmd!r} precisa rodar antes da decisão")
        self.assertIn("run_step \"vitest\"", self.daily)
        self.assertIn("run_step \"heroes-index\"", self.daily)

    def test_daily_run_roda_testes_python(self) -> None:
        self.assertIn(PY_TESTS, self.daily)


if __name__ == "__main__":
    unittest.main()
