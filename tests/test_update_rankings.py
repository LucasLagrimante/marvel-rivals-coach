from __future__ import annotations

import contextlib
import io
import sys
import tempfile
import unittest
from datetime import date
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "scripts"))

import update_rankings as rankings


class UpdateRankingsMetadataTests(unittest.TestCase):
    def test_current_decimal_season_overrides_integer_page_title(self) -> None:
        html = '<title>Tier List · Season 10 (2026)</title><p>Updated Nov 5, 2026. In Season 10.5, Peni Parker leads.</p>'
        self.assertEqual(rankings.extract_meta(html)['season'], 'Season 10.5')

    def test_updated_date_accepts_capitalized_source_label(self) -> None:
        html = '<p>Updated Nov 5, 2026.</p>'
        self.assertEqual(rankings.extract_meta(html)['updatedAt'], '2026-11-05')


class RankingsSeasonWindowTests(unittest.TestCase):
    def _index(self, default_window: str, windows: list[dict]) -> dict:
        return {"settings": {"defaultWindow": default_window}, "windows": windows}

    def test_janela_aberta_da_temporada_atual_e_aceita(self) -> None:
        index = self._index(
            "half_season",
            [
                {"kind": "half_season", "startsOn": "2026-11-14", "endsOn": None, "name": "Doomsday", "seasonNumber": 11},
                {"kind": "last_season", "startsOn": "2026-09-12", "endsOn": "2026-11-14", "name": "Butcher's Blasphemy", "seasonNumber": 10},
            ],
        )
        resolved = rankings.resolve_current_window(index)
        self.assertEqual(resolved["kind"], "half_season")
        self.assertEqual(resolved["window"]["startsOn"], "2026-11-14")
        self.assertIsNone(resolved["window"]["endsOn"])

    def test_fonte_servindo_historico_aborta(self) -> None:
        index = self._index(
            "last_season",
            [{"kind": "last_season", "startsOn": "2026-09-12", "endsOn": "2026-11-14", "name": "Butcher's Blasphemy", "seasonNumber": 10}],
        )
        with self.assertRaises(ValueError):
            rankings.resolve_current_window(index)

    def test_janela_fechada_usa_a_mais_recente_e_marca_atraso(self) -> None:
        index = self._index(
            "half_season",
            [{"kind": "half_season", "startsOn": "2026-11-14", "endsOn": "2026-12-11", "name": "Doomsday", "seasonNumber": 11}],
        )
        resolved = rankings.resolve_current_window(index, today=date(2026, 12, 12))
        self.assertEqual(resolved["window"]["startsOn"], "2026-11-14")
        self.assertEqual(resolved["stale_days"], 1)

    def test_midseason_ativa_nomeia_o_recorte(self) -> None:
        index = self._index(
            "half_season",
            [{"kind": "half_season", "startsOn": "2026-12-11", "endsOn": None, "name": "Doomsday", "seasonNumber": 11}],
        )
        index["cuts"] = [
            {"startsOn": "2026-11-14", "kind": "season", "name": "Doomsday", "seasonNumber": 11},
            {"startsOn": "2026-12-11", "kind": "midseason", "name": "Season 11.5", "seasonNumber": None},
        ]
        meta = rankings.extract_meta("<p>In Season 11</p>", index, today=date(2026, 12, 12))
        self.assertEqual(meta["season"], "Season 11.5")
        self.assertEqual(meta["seasonStart"], "2026-12-11")

    def test_midseason_nao_rotula_janela_que_nao_a_cobre(self) -> None:
        index = self._index(
            "half_season",
            [{"kind": "half_season", "startsOn": "2026-11-14", "endsOn": None, "name": "Doomsday", "seasonNumber": 11}],
        )
        index["cuts"] = [
            {"startsOn": "2026-11-14", "kind": "season", "name": "Doomsday", "seasonNumber": 11},
            {"startsOn": "2026-12-11", "kind": "midseason", "name": "Season 11.5", "seasonNumber": None},
        ]
        meta = rankings.extract_meta("<p>In Season 11</p>", index, today=date(2026, 12, 12))
        self.assertEqual(meta["season"], "Season 11")

    def test_range_da_prosa_fecha_a_janela_e_marca_atraso(self) -> None:
        index = self._index(
            "half_season",
            [{"kind": "half_season", "startsOn": "2026-11-14", "endsOn": None, "name": "Doomsday", "seasonNumber": 11}],
        )
        html = "<p>Nov 14 to Dec 11. Updated Dec 11, 2026. In Season 11.</p>"
        meta = rankings.extract_meta(html, index, today=date(2026, 12, 12))
        self.assertEqual(meta["seasonEnd"], "2026-12-11")
        self.assertEqual(meta["staleDays"], 1)

    def test_escolhe_a_janela_aberta_mais_recente(self) -> None:
        index = self._index(
            "season",
            [
                {"kind": "season", "startsOn": "2026-09-12", "endsOn": None, "name": "Antiga", "seasonNumber": 10},
                {"kind": "season", "startsOn": "2026-11-14", "endsOn": None, "name": "Doomsday", "seasonNumber": 11},
            ],
        )
        resolved = rankings.resolve_current_window(index)
        self.assertEqual(resolved["window"]["seasonNumber"], 11)

    def test_meta_usa_o_numero_da_janela_e_nao_a_prosa_da_pagina(self) -> None:
        index = self._index(
            "half_season",
            [{"kind": "half_season", "startsOn": "2026-11-14", "endsOn": None, "name": "Doomsday", "seasonNumber": 11}],
        )
        html = "<p>In Season 9, the meta changed.</p>"
        meta = rankings.extract_meta(html, index)
        self.assertEqual(meta["season"], "Season 11")
        self.assertEqual(meta["seasonName"], "Doomsday")
        self.assertEqual(meta["seasonStart"], "2026-11-14")
        self.assertEqual(meta["windowKind"], "half_season")


class UpdateRankingsOutputPathTests(unittest.TestCase):
    def test_external_output_path_does_not_fail_after_writing(self) -> None:
        categories = [
            {"role": role, "entries": [{"name": role.title(), "rating": 50, "tier": "B", "rank": 1}]}
            for role in rankings.ROLE_ORDER
        ]
        with tempfile.TemporaryDirectory() as temporary_directory:
            output = Path(temporary_directory) / "rankings.generated.ts"
            argv = ["update_rankings.py", "--output", str(output)]
            with (
                patch.object(sys, "argv", argv),
                patch.object(rankings, "fetch_html", return_value="fixture html"),
                patch.object(rankings, "extract_page_payload", return_value="fixture payload"),
                patch.object(rankings, "extract_hero_rows", return_value=[{"heroId": 1}]),
                patch.object(rankings, "extract_index", return_value={"windows": []}),
                patch.object(rankings, "extract_meta", return_value={
                    "season": "Season 10",
                    "scope": "Standard, todos os ranks",
                    "updatedAt": "2026-11-01",
                }),
                patch.object(rankings, "load_app_heroes", return_value=[]),
                patch.object(rankings, "build_categories", return_value=categories),
                patch.object(rankings, "render_ts", return_value="// generated\n"),
                patch.object(rankings, "audit_roles_against_guides", return_value=[]),
                contextlib.redirect_stdout(io.StringIO()),
            ):
                result = rankings.main()

            self.assertEqual(result, 0)
            self.assertEqual(output.read_text(encoding="utf-8"), "// generated\n")

    def test_without_fetched_at_ignores_only_collection_stamp(self) -> None:
        a = 'export const x = {\n  updatedAt: \'2026-11-11\',\n  fetchedAt: \'2026-11-11T20:02:54Z\',\n  value: 1,\n}'
        b = a.replace('20:02:54Z', '20:06:58Z')
        c = a.replace('value: 1', 'value: 2')
        self.assertEqual(rankings.without_fetched_at(a), rankings.without_fetched_at(b))
        self.assertNotEqual(rankings.without_fetched_at(a), rankings.without_fetched_at(c))


if __name__ == "__main__":
    unittest.main()
