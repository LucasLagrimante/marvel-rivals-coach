from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
HOOK = ROOT / "src" / "hooks" / "useHoverPreview.ts"
HERO_TILE = ROOT / "src" / "components" / "select" / "HeroTile.tsx"
RANKINGS_BOARD = ROOT / "src" / "components" / "rankings" / "RankingsBoard.tsx"


class HoverPreviewContractTests(unittest.TestCase):
    def test_hover_preview_hook_is_the_only_owner_of_the_hover_state(self):
        source = HOOK.read_text(encoding="utf-8")
        self.assertRegex(source, r"HOVER_LINGER_MS\s*=\s*900")
        self.assertIn("prefetchHero(heroId)", source)
        self.assertIn("export function useHoverPreview", source)

    def test_both_screens_consume_the_shared_hook(self):
        for path in (HERO_TILE, RANKINGS_BOARD):
            source = path.read_text(encoding="utf-8")
            self.assertIn(
                "import { useHoverPreview } from '../../hooks/useHoverPreview'",
                source,
                f"{path.name} deve consumir useHoverPreview em vez de copiar o hover",
            )
            self.assertNotIn(
                "HOVER_LINGER_MS",
                source,
                f"{path.name} não pode redeclarar o linger do hover",
            )
            self.assertNotIn(
                "setIsHovering",
                source,
                f"{path.name} não pode duplicar o estado de hover",
            )
            self.assertNotIn(
                "from '../../data/heroLoader'",
                source,
                f"{path.name} não deve prefetchar por conta própria (o hook já o faz)",
            )
            self.assertIn("hover.handleClick(event)", source)


if __name__ == "__main__":
    unittest.main()
