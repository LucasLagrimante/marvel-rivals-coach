import type { CSSProperties, MouseEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import type { HeroSummary, RoleKey } from '../../types'
import { heroPath } from '../../lib/routes'
import { roleLabel } from '../../lib/roles'
import { getHeroMedal, getHeroRoleEntry } from '../../lib/rankings'
import { useHoverPreview } from '../../hooks/useHoverPreview'

/**
 * Slot de personagem no grid de seleção.
 *
 * Web (mouse): o hover ativa o GIF de Lord individualmente.
 * Mobile (toque): o primeiro toque "arma" o tile (mostra a animação e o
 * botão "Próximo"); o segundo toque abre o manual.
 *
 * O estado de hover/arm e o prefetch do guia vivem em `useHoverPreview`,
 * compartilhado com a linha do ranking.
 */
export function HeroTile({
  hero,
  role,
  focused,
  armed,
  onSelect,
  onFocus,
  onArm,
  showRank = true,
  showRole = true,
}: {
  hero: HeroSummary
  role: RoleKey
  focused: boolean
  armed: boolean
  showRank?: boolean
  showRole?: boolean
  onSelect: (heroId: string, event: MouseEvent<HTMLAnchorElement>, role: RoleKey) => void
  onFocus: (heroId: string) => void
  onArm: (heroId: string) => void
}) {
  const defaultArt = hero.selectionPortraitUrl ?? hero.portraitUrl
  const animationArt = hero.selectionHoverUrl
  const entry = showRank ? getHeroRoleEntry(hero.id, role) : undefined
  const rank = entry?.rank
  const medal = getHeroMedal(rank)

  const hover = useHoverPreview({ heroId: hero.id, armed, onArm, onFocus })

  // O GIF só é montado quando precisa: hover (mouse) ou tile armado (toque).
  const showAnimation = Boolean(animationArt) && hover.showAnimation
  // A camada do GIF só substitui o retrato estático quando o GIF realmente carregar.
  const showHoverLayer = showAnimation && hover.hoverLoaded
  const isArmed = hover.isArmed

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    // 1º toque no mobile: arma o tile (mostra a animação) em vez de navegar.
    if (!hover.handleClick(event)) return

    onSelect(hero.id, event, role)
  }

  return (
    <a
      aria-label={`Abrir guia de ${hero.name} como ${roleLabel[role]}`}
      className={`hero-tile ${focused ? 'is-focused' : ''} ${showAnimation ? 'is-hovering' : ''} ${
        isArmed ? 'is-armed' : ''
      } ${showHoverLayer ? 'hover-ready' : ''}`}
      href={heroPath(hero.id)}
      onClick={handleClick}
      onPointerEnter={hover.handlePointerEnter}
      onPointerLeave={hover.handlePointerLeave}
      onPointerDown={hover.handlePointerDown}
      onFocus={hover.handleFocus}
      onBlur={hover.handleBlur}
      style={
        {
          '--slot-primary': hero.theme.primary,
          '--slot-secondary': hero.theme.secondary,
          '--slot-primary-rgb': hero.theme.primaryRgb,
          '--slot-secondary-rgb': hero.theme.secondaryRgb,
          '--portrait-art-scale': hero.selectionPortraitFit?.scale,
          '--portrait-art-x':
            hero.selectionPortraitFit?.x !== undefined ? `${hero.selectionPortraitFit.x}%` : undefined,
          '--portrait-art-y':
            hero.selectionPortraitFit?.y !== undefined ? `${hero.selectionPortraitFit.y}%` : undefined,
          '--hover-art-scale': hero.selectionHoverFit?.scale,
          '--hover-art-x':
            hero.selectionHoverFit?.x !== undefined ? `${hero.selectionHoverFit.x}%` : undefined,
          '--hover-art-y':
            hero.selectionHoverFit?.y !== undefined ? `${hero.selectionHoverFit.y}%` : undefined,
        } as CSSProperties
      }
    >
      <span className="hero-tile-art">
        <img src={defaultArt} alt="" loading="lazy" decoding="async" width={160} height={160} />
      </span>
      {showAnimation ? (
        <span className="hero-tile-art is-hover">
          <img
            src={animationArt}
            alt=""
            onLoad={() => hover.setHoverLoaded(true)}
            onError={() => hover.setHoverLoaded(false)}
          />
        </span>
      ) : null}
      <span className="hero-tile-shade" aria-hidden="true" />
      {entry ? (
        <span
          className="hero-tile-rank"
          data-medal={medal}
          title={`#${entry.rank} (${roleLabel[role]}) · Tier ${entry.tier} no meta`}
        >
          <span className="hero-tile-rank-hash">#</span>
          <span className="hero-tile-rank-number">{entry.rank}</span>
          <span className="hero-tile-rank-tier" data-tier={entry.tier}>
            {entry.tier}
          </span>
        </span>
      ) : null}
      <span className="hero-tile-info">
        <strong>{hero.name}</strong>
        {showRole ? <span>{roleLabel[role]}</span> : null}
      </span>
      {isArmed ? (
        <span className="hero-tile-cta">
          Próximo
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      ) : null}
    </a>
  )
}
