"""
Gera o ranking de personagens a partir do Counterwatch e fixa os dados no app.

O app roda no GitHub Pages (estático), então o ranking não é buscado em runtime:
este script baixa os dados agregados de partidas ranqueadas, normaliza para o
formato do app e grava `src/data/rankings.ts`. Rode o script quando quiser
publicar um snapshot novo.

Fonte dos dados:
  https://www.counterwatch.gg/stats/marvel-rivals/tier-list
  (Marvel Rivals Standard, todos os ranks — atualizado diariamente pelo site)

O que o script faz:
  1. Baixa a página do tier list e extrai o payload embutido (Next.js RSC).
  2. Monta o ranking por categoria (Vanguarda / Duelista / Estrategista),
     ordenado pela taxa de vitória ajustada por amostra (shrunk win rate).
  3. Calcula o rating 0–100 do app: rating = 50 + (winRateAjustada − 50) × 4.
  4. Liga cada personagem ao guia do app quando existir (id do herói).
  5. Baixa os retratos para `public/rankings/<slug>.webp` quando o herói não
     tem asset local em `public/heroes/select/`.
  6. Grava `src/data/rankings.ts` com os dados tipados.

Exemplos:
  python scripts/update_rankings.py
  python scripts/update_rankings.py --skip-images
  python scripts/update_rankings.py --html /tmp/counterwatch.html
"""

from __future__ import annotations

import argparse
import json
import re
import sys
import unicodedata
import urllib.request
from datetime import date, datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE_URL = "https://www.counterwatch.gg/stats/marvel-rivals/tier-list"
SOURCE_NAME = "Counterwatch"
OUTPUT_PATH = ROOT / "src" / "data" / "rankings.ts"
RANKING_IMAGE_DIR = ROOT / "public" / "rankings"
SELECT_IMAGE_DIR = ROOT / "public" / "heroes" / "select"
HERO_DIR = ROOT / "src" / "data" / "heroes"
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36"
HEADERS = {
    "User-Agent": UA,
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9,pt-BR;q=0.8",
}

ROLE_ORDER = ("vanguard", "duelist", "strategist")
ROLE_MAP = {
    "Vanguard": "vanguard",
    "Duelist": "duelist",
    "Strategist": "strategist",
}
ROLE_LABELS = {
    "vanguard": "Vanguarda",
    "duelist": "Duelista",
    "strategist": "Estrategista",
}
RATING_FACTOR = 4
MIN_MATCH_LENGTH = 4

# Heróis do source cujo nome não casa automaticamente com nome/aliases do app.
GUIDE_OVERRIDES = {
    "gorr the god butcher": "gorr",
    "deadpool duelist": "deadpool",
    "deadpool strategist": "deadpool",
    "deadpool vanguard": "deadpool",
}


def fetch_html(url: str) -> str:
    request = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(request, timeout=45) as response:
        return response.read().decode("utf-8", errors="replace")


def normalize_name(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = "".join(char for char in value if not unicodedata.combining(char))
    value = value.replace("&", " and ")
    value = re.sub(r"\([^)]*\)", " ", value)
    value = re.sub(r"[^a-zA-Z0-9]+", " ", value)
    return " ".join(value.lower().split())


def slugify(value: str) -> str:
    value = unicodedata.normalize("NFKD", value)
    value = "".join(char for char in value if not unicodedata.combining(char))
    value = re.sub(r"\([^)]*\)", " ", value)
    value = re.sub(r"[^a-zA-Z0-9]+", "-", value)
    return value.strip("-").lower()


def load_app_heroes() -> list[dict]:
    """Lê id, nome e aliases de cada arquivo de herói do app."""
    heroes = []
    for path in sorted(HERO_DIR.glob("*.ts")):
        if path.name == "index.ts":
            continue

        content = path.read_text(encoding="utf-8")
        # O ^ ancorado pegava so herois com `name:` sozinho na linha; os
        # arquivos no formato compacto (`id: 'x', name: 'Y'`) ficavam de fora
        # e nunca recebiam guideId no ranking.
        hero_id = re.search(r"\bid:\s*'([^']+)'", content)
        name = re.search(r"\bname:\s*'([^']+)'", content)
        aliases = re.search(r"aliases:\s*\[(.*?)\]", content, flags=re.S)
        if not hero_id or not name:
            continue

        alias_values = re.findall(r"'([^']*)'", aliases.group(1)) if aliases else []
        heroes.append(
            {
                "id": hero_id.group(1),
                "name": name.group(1),
                "candidates": [name.group(1), hero_id.group(1).replace("-", " "), *alias_values],
            }
        )
    return heroes


def match_guide(app_heroes: list[dict], display_name: str) -> dict | None:
    normalized = normalize_name(display_name)
    if normalized in GUIDE_OVERRIDES:
        wanted = GUIDE_OVERRIDES[normalized]
        return next((hero for hero in app_heroes if hero["id"] == wanted), None)

    first_token = normalized.split()[0] if normalized else ""
    best: tuple[int, dict] | None = None

    for hero in app_heroes:
        for candidate in hero["candidates"]:
            normalized_candidate = normalize_name(candidate)
            if not normalized_candidate:
                continue
            if normalized_candidate == normalized:
                return hero
            if len(normalized_candidate) < MIN_MATCH_LENGTH:
                continue
            # Correspondência parcial exige o mesmo primeiro token: evita casar
            # "Storm" com "Sue Storm" (alias) ao ligar o nome da fonte ao guia.
            if normalized_candidate.split()[0] != first_token:
                continue
            if normalized_candidate in normalized or normalized in normalized_candidate:
                if best is None or len(normalized_candidate) > best[0]:
                    best = (len(normalized_candidate), hero)

    return best[1] if best else None


def find_local_portrait(hero_id: str) -> str | None:
    """Retorna o caminho público do asset local de seleção, se existir."""
    wanted = asset_tokens(hero_id)
    if not wanted:
        return None

    for path in sorted(SELECT_IMAGE_DIR.glob("*.png")):
        if asset_tokens(path.stem) == wanted:
            return f"heroes/select/{path.name}"
    return None


def asset_tokens(value: str) -> set[str]:
    tokens = normalize_name(value.replace("-", " ").replace("_", " ")).split()
    return {token for token in tokens if token not in {"and", "e"}}


def extract_page_payload(html: str) -> str:
    chunks = re.findall(r'self\.__next_f\.push\(\[1,"(.*?)"\]\)', html, flags=re.S)
    return "".join(json.loads(f'"{chunk}"') for chunk in chunks)


def extract_hero_rows(payload: str) -> list[dict]:
    decoder = json.JSONDecoder()
    rows: dict[int, dict] = {}

    for match in re.finditer(r'\{"heroId"', payload):
        try:
            row, _ = decoder.raw_decode(payload, match.start())
        except json.JSONDecodeError:
            continue
        if not isinstance(row, dict) or "shrunkWinRate" not in row:
            continue
        rows[row["heroId"]] = row

    return list(rows.values())


def extract_index(payload: str) -> dict | None:
    """Extrai o índice da página (settings, cuts, windows) embutido no RSC."""
    start = payload.find('{"settings"')
    if start < 0:
        return None
    try:
        index, _ = json.JSONDecoder().raw_decode(payload, start)
    except json.JSONDecodeError:
        return None
    if not isinstance(index, dict) or not index.get("windows"):
        return None
    return index


# Janelas que representam a temporada em andamento. `last_season` e qualquer
# janela fechada (endsOn preenchido) são histórico e nunca podem ser publicadas.
CURRENT_WINDOW_KINDS = ("half_season", "patch", "season")


def resolve_current_window(index: dict, today: date | None = None) -> dict:
    """Resolve a janela da temporada/mid-season atual e nunca devolve histórico antigo.

    Regra do produto: o ranking cobre da última mid-season (ou do início da temporada)
    até hoje. A fonte (Counterwatch) recorta isso na janela default; quando ela abre a
    janela da mid-season, o `startsOn` sobe e o recorte acompanha sozinho.

    Se a fonte ainda não abriu a janela nova (caso de 12/12/2026: a Season 11 fechou em
    11/12 e a 11.5 não apareceu), usamos a janela mais recente e devolvemos `stale_days`
    para o relatório avisar que o dado tem atraso — em vez de travar o pipeline.
    """
    today = today or date.today()
    settings = index.get("settings") or {}
    default_kind = settings.get("defaultWindow")
    if default_kind not in CURRENT_WINDOW_KINDS:
        raise ValueError(
            f"Counterwatch serve a janela {default_kind!r}, que não é a temporada atual; "
            "abortando para não publicar ranking histórico."
        )

    candidates = [
        window
        for window in index.get("windows") or []
        if window.get("kind") == default_kind and window.get("startsOn")
    ]
    if not candidates:
        raise ValueError(
            "Nenhuma janela da temporada atual no índice do Counterwatch; "
            "abortando para não publicar ranking histórico."
        )

    candidates.sort(key=lambda window: window.get("startsOn") or "", reverse=True)

    def covers_today(window: dict) -> bool:
        ends_on = window.get("endsOn")
        return not ends_on or ends_on >= today.isoformat()

    current = next((window for window in candidates if covers_today(window)), candidates[0])
    ends_on = current.get("endsOn")
    stale_days = 0
    if ends_on:
        stale_days = max(0, (today - date.fromisoformat(ends_on)).days)

    return {"kind": current.get("kind"), "window": current, "stale_days": stale_days}


def resolve_active_cut(index: dict, today: date | None = None) -> dict | None:
    """Cut (temporada ou mid-season) mais recente que já começou."""
    today = today or date.today()
    active = None
    for cut in index.get("cuts") or []:
        starts_on = cut.get("startsOn")
        if not starts_on or starts_on > today.isoformat():
            continue
        if active is None or starts_on > (active.get("startsOn") or ""):
            active = cut
    return active


_MONTHS = {
    name: index
    for index, name in enumerate(
        ("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"),
        start=1,
    )
}


def extract_page_range(plain: str, year: int | None = None) -> tuple[str, str]:
    """Lê o range impresso na página ("Nov 14 to Dec 11").

    O índice do Counterwatch pode continuar com `endsOn: null` depois de fechar a
    janela (caso de 12/12/2026: prosa dizia "Nov 14 to Dec 11", índice dizia aberta).
    A prosa é o sinal de que o recorte terminou e permite medir o atraso da fonte.
    """
    match = re.search(
        r"\b([A-Z][a-z]{2})\s+(\d{1,2})\s+to\s+([A-Z][a-z]{2})\s+(\d{1,2})\b", plain
    )
    if not match:
        return "", ""
    year = year or date.today().year
    start_month = _MONTHS.get(match.group(1))
    end_month = _MONTHS.get(match.group(3))
    if not start_month or not end_month:
        return "", ""
    end_year = year + 1 if end_month < start_month else year
    try:
        start = date(year, start_month, int(match.group(2)))
        end = date(end_year, end_month, int(match.group(4)))
    except ValueError:
        return "", ""
    return start.isoformat(), end.isoformat()


def extract_meta(html: str, index: dict | None = None, today: date | None = None) -> dict:
    today = today or date.today()
    plain = re.sub(r"<!-- -->", "", html)
    season = re.search(r"\bIn\s+Season\s+(\d+(?:\.\d+)?)", plain, flags=re.I)
    if not season:
        season = re.search(r"\bSeason\s+(\d+(?:\.\d+)?)", plain, flags=re.I)
    updated = re.search(
        r"\bupdated\s+([A-Z][a-z]{2}\s+\d{1,2},\s+\d{4})", plain, flags=re.I
    )
    scope = re.search(r"Marvel Rivals (Standard|Conquest),\s*([a-z ]+ranks)", plain)

    updated_iso = ""
    if updated:
        updated_iso = datetime.strptime(updated.group(1), "%b %d, %Y").strftime("%Y-%m-%d")

    scope_text = "Standard, todos os ranks"
    if scope:
        rank_label = {"all ranks": "todos os ranks"}.get(scope.group(2), scope.group(2))
        scope_text = f"{scope.group(1)}, {rank_label}"

    # A temporada vem do índice da fonte (janela + cut), não da prosa da página:
    # o texto pode continuar dizendo "Season 11" depois de um patch de meio de temporada.
    season_text = f"Season {season.group(1)}" if season else "Temporada atual"
    season_name = ""
    season_start = ""
    season_end = ""
    window_kind = ""
    stale_days = 0
    if index:
        resolved = resolve_current_window(index, today)
        window = resolved["window"]
        stale_days = resolved.get("stale_days", 0)
        if window.get("seasonNumber"):
            season_text = f"Season {window['seasonNumber']}"
        season_name = str(window.get("name") or "")
        season_start = str(window.get("startsOn") or "")
        season_end = str(window.get("endsOn") or "")
        window_kind = str(resolved["kind"] or "")

        # A prosa da página fecha o range mesmo quando o índice segue com endsOn null.
        page_start, page_end = extract_page_range(
            plain, int(updated_iso[:4]) if updated_iso else None
        )
        if page_end:
            season_end = page_end
            stale_days = max(0, (today - date.fromisoformat(page_end)).days)
            if not season_start:
                season_start = page_start

        # Mid-season ativa (ex.: "Season 11.5") nomeia o recorte quando ela já começou
        # depois do início da janela publicada — é o "da última mid até hoje" do produto.
        active_cut = resolve_active_cut(index, today)
        if (
            active_cut
            and active_cut.get("kind") == "midseason"
            and season_start >= (active_cut.get("startsOn") or "")
            and active_cut.get("name")
        ):
            season_text = str(active_cut["name"])
            season_name = str(active_cut.get("name") or season_name)

    return {
        "season": season_text,
        "seasonName": season_name,
        "seasonStart": season_start,
        "seasonEnd": season_end,
        "windowKind": window_kind,
        "staleDays": stale_days,
        "scope": scope_text,
        "updatedAt": updated_iso,
    }



def compute_rating(shrunk_win_rate: float) -> int:
    rating = 50 + (shrunk_win_rate * 100 - 50) * RATING_FACTOR
    return max(0, min(100, round(rating)))


def compute_tier(shrunk_win_rate: float) -> str:
    """Replica os limites de tier usados pelo Counterwatch no cliente."""
    if shrunk_win_rate >= 0.53:
        return "S"
    if shrunk_win_rate >= 0.515:
        return "A"
    if shrunk_win_rate >= 0.5:
        return "B"
    if shrunk_win_rate >= 0.485:
        return "C"
    if shrunk_win_rate >= 0.47:
        return "D"
    return "F"


def normalize_source_rows(rows: list[dict]) -> list[dict]:
    """Normaliza o payload RSC atual; pickrate é calculado no cliente upstream."""
    if not rows or "pickrate" in rows[0]:
        return rows

    required = {"heroRawName", "roleName", "shrunkWinRate", "winRate", "totalMatches", "pickMatches"}
    missing = required - set(rows[0])
    if missing:
        raise ValueError(f"Contrato Counterwatch não reconhecido; campos ausentes: {sorted(missing)}")

    team_matches = sum(float(row["totalMatches"]) for row in rows)
    if team_matches <= 0:
        raise ValueError("Counterwatch retornou amostra total inválida para calcular pickrate")

    # O bundle atual: pickMatches / (2 * (sum(totalMatches) / 12));
    # Standard é 6v6, sem ajuste de ban para esta página.
    pickrate_denominator = 2 * (team_matches / 12)
    normalized = []
    for source in rows:
        row = dict(source)
        row["displayName"] = str(row["heroRawName"]).title()
        row["tier"] = compute_tier(float(row["shrunkWinRate"]))
        row["pickrate"] = float(row["pickMatches"]) / pickrate_denominator
        normalized.append(row)
    return normalized


def download_portrait(row: dict, slug: str, force: bool) -> str | None:
    RANKING_IMAGE_DIR.mkdir(parents=True, exist_ok=True)
    out_path = RANKING_IMAGE_DIR / f"{slug}.webp"

    if out_path.exists() and not force:
        return f"rankings/{out_path.name}"

    image_url = row.get("imageUrl")
    if not image_url:
        if out_path.exists():
            return f"rankings/{out_path.name}"
        print(f"  sem URL de retrato para {row.get('displayName', slug)}")
        return None

    request = urllib.request.Request(image_url, headers=HEADERS)
    try:
        with urllib.request.urlopen(request, timeout=35) as response:
            out_path.write_bytes(response.read())
    except Exception as exc:  # noqa: BLE001 - script de manutenção, reporta e segue
        print(f"  falha ao baixar retrato de {row['displayName']}: {exc}")
        return None

    return f"rankings/{out_path.name}"


def build_entry(row: dict, rank: int, app_heroes: list[dict], skip_images: bool, force_images: bool, slug: str | None = None) -> dict:
    display_name = row["displayName"]
    guide = match_guide(app_heroes, display_name)
    slug = slug or slugify(display_name)

    portrait_url = find_local_portrait(guide["id"]) if guide else None
    if not portrait_url and not skip_images:
        portrait_url = download_portrait(row, slug, force_images)
    if not portrait_url:
        existing_rank_portrait = RANKING_IMAGE_DIR / f"{slug}.webp"
        portrait_url = (
            f"rankings/{existing_rank_portrait.name}"
            if existing_rank_portrait.exists()
            else row.get("imageUrl", "")
        )
    if not portrait_url:
        raise ValueError(f"Sem retrato local ou URL de origem para {display_name} ({slug})")

    entry = {
        "rank": rank,
        "slug": slug,
        "name": guide["name"] if guide else display_name,
        "gameName": display_name,
        "tier": row["tier"],
        "rating": compute_rating(row["shrunkWinRate"]),
        "winRate": round(row["winRate"] * 100, 1),
        "pickRate": round(row["pickrate"] * 100, 1),
        "matches": round(row["totalMatches"]),
        "portraitUrl": portrait_url,
    }
    if guide:
        entry["guideId"] = guide["id"]
    return entry


def build_categories(rows: list[dict], app_heroes: list[dict], skip_images: bool, force_images: bool) -> list[dict]:
    rows = normalize_source_rows(rows)
    categories = []

    used_slugs: set[str] = set()
    for role_key in ROLE_ORDER:
        role_rows = [row for row in rows if ROLE_MAP.get(row["roleName"]) == role_key]
        role_rows.sort(
            key=lambda row: (-row["shrunkWinRate"], -row["pickrate"], row["displayName"].lower())
        )

        entries = []
        for index, row in enumerate(role_rows):
            base_slug = slugify(row["displayName"])
            slug = base_slug
            if slug in used_slugs:
                slug = f"{base_slug}-{role_key}"
            used_slugs.add(slug)
            entries.append(build_entry(row, index + 1, app_heroes, skip_images, force_images, slug))
        categories.append({"role": role_key, "entries": entries})

    return categories


def audit_roles_against_guides(categories: list[dict]) -> list[str]:
    """Cruza a categoria do ranking com `roles` de cada guia.

    O tier list vem da Counterwatch e o guia traz a role canônica. Se a mesma
    persona aparece em duas roles (bruteforce de crustáceo é 'vanguard'), a
    entrada pode acabar na categoria errada e ninguém nota: o app mostra
    Devil Dinosaur (Vanguarda) numa lista de Duelistas.

    Só julga os heróis que TÊM guia — sem guia não há verdade canônica local.
    """
    problems = []
    for category in categories:
        role_key = category["role"]
        for entry in category["entries"]:
            guide_id = entry.get("guideId")
            if not guide_id:
                continue
            guide_path = ROOT / "src" / "data" / "heroes" / f"{guide_id}.ts"
            if not guide_path.exists():
                problems.append(
                    f"{entry['gameName']}: guideId '{guide_id}' aponta para arquivo inexistente"
                )
                continue
            text = guide_path.read_text(encoding="utf-8")
            match = re.search(r"roles:\s*\[([^\]]*)\]", text)
            if not match:
                problems.append(f"{entry['gameName']}: guia '{guide_id}' sem campo roles")
                continue
            roles = {r.strip().strip("'\"") for r in match.group(1).split(",")}
            roles = {r.lower() for r in roles if r}
            if role_key.lower() not in roles:
                problems.append(
                    f"{entry['gameName']}: ranking classifica como "
                    f"{ROLE_LABELS.get(role_key, role_key)} mas o guia declara {sorted(roles)}"
                )
    return problems


def ts_string(value: str) -> str:
    escaped = value.replace("\\", "\\\\").replace("'", "\\'")
    return f"'{escaped}'"


def render_ts(data: dict) -> str:
    lines = [
        "// Arquivo gerado por scripts/update_rankings.py — não editar manualmente.",
        f"// Fonte: {data['source']['name']} ({data['source']['url']})",
        "import type { RankingsData } from '../types'",
        "",
        r"const publicAsset = (path: string) => /^https?:\/\//i.test(path) ? path : `${import.meta.env.BASE_URL}${path}`",
        "",
        "export const rankings: RankingsData = {",
        f"  season: {ts_string(data['season'])},",
        f"  seasonName: {ts_string(data.get('seasonName') or '')},",
        f"  seasonStart: {ts_string(data.get('seasonStart') or '')},",
        f"  seasonEnd: {ts_string(data.get('seasonEnd') or '')},",
        f"  windowKind: {ts_string(data.get('windowKind') or '')},",
        f"  staleDays: {int(data.get('staleDays') or 0)},",
        f"  scope: {ts_string(data['scope'])},",
        f"  updatedAt: {ts_string(data['updatedAt'])},",
        f"  fetchedAt: {ts_string(data['fetchedAt'])},",
        "  source: {",
        f"    name: {ts_string(data['source']['name'])},",
        f"    url: {ts_string(data['source']['url'])},",
        "  },",
        "  categories: [",
    ]

    for category in data["categories"]:
        lines.append("    {")
        lines.append(f"      role: {ts_string(category['role'])},")
        lines.append("      entries: [")
        for entry in category["entries"]:
            lines.append("        {")
            lines.append(f"          rank: {entry['rank']},")
            lines.append(f"          slug: {ts_string(entry['slug'])},")
            lines.append(f"          name: {ts_string(entry['name'])},")
            lines.append(f"          gameName: {ts_string(entry['gameName'])},")
            lines.append(f"          tier: {ts_string(entry['tier'])},")
            lines.append(f"          rating: {entry['rating']},")
            lines.append(f"          winRate: {entry['winRate']},")
            lines.append(f"          pickRate: {entry['pickRate']},")
            lines.append(f"          matches: {entry['matches']},")
            if entry.get("guideId"):
                lines.append(f"          guideId: {ts_string(entry['guideId'])},")
            lines.append(f"          portraitUrl: publicAsset({ts_string(entry['portraitUrl'])}),")
            lines.append("        },")
        lines.append("      ],")
        lines.append("    },")

    lines.append("  ],")
    lines.append("}")
    lines.append("")
    return "\n".join(lines)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Atualiza o ranking de personagens fixado no app.")
    parser.add_argument("--skip-images", action="store_true", help="Não baixa retratos; usa a URL remota da fonte.")
    parser.add_argument("--force-images", action="store_true", help="Baixa os retratos de novo mesmo se já existirem.")
    parser.add_argument("--html", help="Usa um HTML local da fonte em vez de baixar a página.")
    parser.add_argument("--output", default=str(OUTPUT_PATH), help="Caminho do arquivo .ts gerado.")
    return parser.parse_args()


FETCHED_AT_LINE = re.compile(r"(?m)^(\s*)fetchedAt: .*$")


def without_fetched_at(content: str) -> str:
    """Compara conteúdo ignorando o carimbo de coleta, que muda a cada execução."""
    return FETCHED_AT_LINE.sub(r"\1fetchedAt: <ignored>", content)


def main() -> int:
    args = parse_args()

    print("Baixando tier list do Counterwatch..." if not args.html else f"Lendo HTML local: {args.html}")
    html = Path(args.html).read_text(encoding="utf-8") if args.html else fetch_html(SOURCE_URL)

    payload = extract_page_payload(html)
    rows = extract_hero_rows(payload)
    if not rows:
        print("Nenhum personagem encontrado no payload. A fonte pode ter mudado de formato.")
        return 1

    index = extract_index(payload)
    if index is None:
        print("Índice de temporadas não encontrado no payload; abortando para não publicar ranking sem janela verificada.")
        return 1

    try:
        meta = extract_meta(html, index)
    except ValueError as error:
        print(f"[RANKING_FORA_DA_TEMPORADA] {error}")
        return 1

    if meta.get("staleDays", 0) > 7:
        print(
            f"[RANKING_FORA_DA_TEMPORADA] fonte parada em {meta.get('seasonEnd')} "
            f"({meta['staleDays']} dias de atraso); recorte não cobre a temporada atual."
        )
        return 1
    app_heroes = load_app_heroes()
    categories = build_categories(rows, app_heroes, args.skip_images, args.force_images)

    data = {
        "season": meta["season"],
        "seasonName": meta.get("seasonName", ""),
        "seasonStart": meta.get("seasonStart", ""),
        "seasonEnd": meta.get("seasonEnd", ""),
        "windowKind": meta.get("windowKind", ""),
        "staleDays": meta.get("staleDays", 0),
        "scope": meta["scope"],
        "updatedAt": meta["updatedAt"],
        "fetchedAt": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "source": {"name": SOURCE_NAME, "url": SOURCE_URL},
        "categories": categories,
    }

    output_path = Path(args.output)
    rendered = render_ts(data)
    current = output_path.read_text(encoding="utf-8") if output_path.exists() else None
    if current is not None and without_fetched_at(current) == without_fetched_at(rendered):
        # Só o carimbo de coleta mudou: não reescrever para não gerar commit vazio.
        print("Rankings sem mudança de dados; arquivo preservado (fetchedAt não atualizado).")
    else:
        output_path.write_text(rendered, encoding="utf-8")

    linked = sum(1 for category in categories for entry in category["entries"] if entry.get("guideId"))
    total = sum(len(category["entries"]) for category in categories)
    print(f"{meta['season']} · {meta['scope']} · atualizado em {meta['updatedAt'] or 'desconhecido'}")
    if meta.get("staleDays"):
        print(
            f"[MID_SEASON_LAG] fonte ainda sem janela nova: dados até {meta.get('seasonEnd')} "
            f"({meta['staleDays']} dia(s) de atraso)"
        )
    for category in categories:
        top = category["entries"][0]
        print(f"  {ROLE_LABELS[category['role']]}: {len(category['entries'])} heróis | #1 {top['name']} ({top['rating']})")
    print(f"{linked} de {total} personagens ligados a guias do app:")
    for category in categories:
        for entry in category["entries"]:
            if entry.get("guideId"):
                print(f"  {entry['gameName']} -> {entry['guideId']} ({entry['name']})")

    # imprime o top-3 de cada categoria explicitamente, com o rótulo da role.
    # Sem isso o relatório do agente confunde Vanguarda com Duelista e publica
    # "subiu para 2o da Duelista" quando o heroi e o 2o da Vanguarda.
    print("Top 3 por role:")
    for category in categories:
        label = ROLE_LABELS.get(category["role"], category["role"])
        podium = ", ".join(
            f"#{e['rank']} {e['name']} (tier {e['tier']})" for e in category["entries"][:3]
        )
        print(f"  {label}: {podium}")

    problems = audit_roles_against_guides(categories)
    if problems:
        print("[!] Role do ranking diverge do guia:")
        for problem in problems:
            print(f"    - {problem}")
        print("    Corrija a categoria (ROLE_MAP da Counterwatch) ou o campo roles do guia.")
    else:
        print("ok: toda entrada com guia bate com a role do guia.")
    try:
        display_path = output_path.resolve().relative_to(ROOT)
    except ValueError:
        display_path = output_path.resolve()
    print(f"Arquivo gerado: {display_path}")
    return 1 if problems else 0


if __name__ == "__main__":
    sys.exit(main())
