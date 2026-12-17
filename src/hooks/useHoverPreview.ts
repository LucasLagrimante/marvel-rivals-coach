import { useCallback, useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import { prefetchHero } from '../data/heroLoader'

/** Tempo que a animação continua depois que o mouse sai (permite animar vários ao passar rápido). */
export const HOVER_LINGER_MS = 900

type HoverTarget = HTMLElement

/**
 * Estado de hover/arm compartilhado entre o slot de seleção (`HeroTile`) e a
 * linha do ranking (`RankingsBoard`).
 *
 * Web (mouse): o hover liga a animação com um debounce que a mantém por um
 *   tempo depois da saída do mouse; foco por teclado também anima.
 * Mobile (toque): o primeiro toque não navega — "arma" o item (mostra a
 *   animação e o CTA); o segundo toque abre o manual.
 *
 * A detecção do modo NÃO usa `matchMedia('(hover: hover)')`: o modo vem do
 * próprio evento (`pointerenter` com `pointerType === 'mouse'` liga o hover;
 * `pointerdown` de toque/pen arma o item), assim o comportamento segue o
 * dispositivo que o usuário realmente usa.
 *
 * O download do guia (`prefetchHero`) é disparado nos mesmos sinais de
 * intenção nas duas telas: hover, foco por teclado e primeiro toque.
 */
export function useHoverPreview({
  heroId,
  armed,
  onArm,
  onFocus,
}: {
  /** Id do guia a pré-carregar; ausente desliga o prefetch. */
  heroId: string | undefined
  /** Estado armado controlado pelo chamador (primeiro toque no mobile). */
  armed: boolean
  onArm?: (heroId: string) => void
  onFocus?: (heroId: string) => void
}) {
  // null = ainda não decidido (o primeiro evento decide); true = mouse; false = toque.
  const [isMouseMode, setIsMouseMode] = useState<boolean | null>(null)
  const [isHovering, setIsHovering] = useState(false)
  const [hoverLoaded, setHoverLoaded] = useState(false)
  const lastInputWasTouch = useRef(false)
  const lingerRef = useRef<number | null>(null)

  const prefetch = useCallback(() => {
    if (heroId) prefetchHero(heroId)
  }, [heroId])

  const clearLinger = useCallback(() => {
    if (lingerRef.current !== null) {
      window.clearTimeout(lingerRef.current)
      lingerRef.current = null
    }
  }, [])

  useEffect(() => clearLinger, [clearLinger])

  const startHover = useCallback(() => {
    clearLinger()
    setIsMouseMode(true)
    setIsHovering(true)
    if (heroId) onFocus?.(heroId)
    prefetch()
  }, [clearLinger, heroId, onFocus, prefetch])

  const endHover = useCallback(() => {
    clearLinger()
    lingerRef.current = window.setTimeout(() => {
      setIsHovering(false)
      lingerRef.current = null
    }, HOVER_LINGER_MS)
  }, [clearLinger])

  const handlePointerEnter = (event: ReactPointerEvent<HoverTarget>) => {
    const isTouch = event.pointerType === 'touch' || event.pointerType === 'pen'

    lastInputWasTouch.current = isTouch

    if (isTouch) {
      // Toque não liga hover; o modo fica em toque até o mouse reaparecer.
      setIsMouseMode(false)
      return
    }

    startHover()
  }

  const handlePointerLeave = (event: ReactPointerEvent<HoverTarget>) => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') return
    endHover()
  }

  const handlePointerDown = (event: ReactPointerEvent<HoverTarget>) => {
    if (event.pointerType === 'touch' || event.pointerType === 'pen') {
      lastInputWasTouch.current = true
      setIsMouseMode(false)
    }
  }

  // Teclado (Tab) também deve animar; só o foco vindo de toque é ignorado.
  const handleFocus = () => {
    if (lastInputWasTouch.current) return
    startHover()
  }

  /**
   * Trata o clique/toque no link: no primeiro toque (modo touch, ainda não
   * armado) previne a navegação e arma o item; devolve `true` quando o
   * chamador deve seguir com a navegação.
   */
  const handleClick = (event: MouseEvent<HoverTarget>) => {
    if (isMouseMode === false && !armed) {
      event.preventDefault()
      clearLinger()
      if (heroId) {
        onArm?.(heroId)
        onFocus?.(heroId)
      }
      prefetch()
      return false
    }
    return true
  }

  const showAnimation = isMouseMode === false ? armed : isHovering
  const isArmed = isMouseMode === false && armed

  return {
    showAnimation,
    hoverLoaded,
    setHoverLoaded,
    isArmed,
    handlePointerEnter,
    handlePointerLeave,
    handlePointerDown,
    handleFocus,
    handleBlur: endHover,
    handleClick,
  }
}
