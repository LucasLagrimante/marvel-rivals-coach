// @vitest-environment jsdom
import { useState } from 'react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render } from '@testing-library/react'

vi.mock('../data/heroLoader', () => ({
  prefetchHero: vi.fn(),
  loadHero: vi.fn(),
  getLoadedHero: vi.fn(),
}))

import { prefetchHero } from '../data/heroLoader'
import { HeroTile } from '../components/select/HeroTile'
import { RankingsBoard } from '../components/rankings/RankingsBoard'
import { heroIndex } from '../data/heroIndex'
import { HOVER_LINGER_MS } from './useHoverPreview'

// jsdom não implementa `PointerEvent`; o React só entrega `pointerType` se o
// evento carregar esse campo, então o polyfill precisa existir antes do render.
if (typeof window.PointerEvent === 'undefined') {
  class PointerEventPolyfill extends MouseEvent {
    pointerType: string

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init)
      this.pointerType = init.pointerType ?? ''
    }
  }

  Object.defineProperty(window, 'PointerEvent', { value: PointerEventPolyfill, configurable: true })
}

const hero = heroIndex.find((item) => item.id === 'spider-man')!

function HeroHarness({
  onSelect,
}: {
  onSelect: (heroId: string, event?: { preventDefault: () => void }) => void
}) {
  const [armed, setArmed] = useState(false)

  return (
    <HeroTile
      hero={hero}
      role={hero.roles[0]}
      focused={false}
      armed={armed}
      onSelect={(heroId, event) => onSelect(heroId, event)}
      onFocus={() => undefined}
      onArm={() => setArmed(true)}
    />
  )
}

function prefetchMock() {
  return vi.mocked(prefetchHero)
}

beforeEach(() => {
  prefetchMock().mockClear()
})

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe('HeroTile — hover e toque', () => {
  it('hover de mouse anima o tile e dispara o prefetch do guia', () => {
    const onSelect = vi.fn()
    const { container } = render(<HeroHarness onSelect={onSelect} />)
    const tile = container.querySelector<HTMLAnchorElement>('a.hero-tile')!

    fireEvent.pointerOver(tile, { pointerType: 'mouse' })

    expect(tile.className).toContain('is-hovering')
    expect(prefetchMock()).toHaveBeenCalledWith('spider-man')
    expect(onSelect).not.toHaveBeenCalled()
  })

  it('manter o foco por teclado também prefetcha o guia', () => {
    const onSelect = vi.fn()
    const { container } = render(<HeroHarness onSelect={onSelect} />)
    const tile = container.querySelector<HTMLAnchorElement>('a.hero-tile')!

    act(() => tile.focus())

    expect(tile.className).toContain('is-hovering')
    expect(prefetchMock()).toHaveBeenCalledWith('spider-man')
  })

  it('primeiro toque arma o tile sem navegar; o segundo abre o guia', () => {
    const onSelect = vi.fn((_, event) => event?.preventDefault())
    const { container } = render(<HeroHarness onSelect={onSelect} />)
    const tile = container.querySelector<HTMLAnchorElement>('a.hero-tile')!

    fireEvent.pointerDown(tile, { pointerType: 'touch' })
    fireEvent.pointerOver(tile, { pointerType: 'touch' })
    fireEvent.click(tile)

    expect(onSelect).not.toHaveBeenCalled()
    expect(tile.className).toContain('is-armed')
    expect(prefetchMock()).toHaveBeenCalledWith('spider-man')

    fireEvent.click(tile)

    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(onSelect.mock.calls[0][0]).toBe('spider-man')
  })
})

describe('RankingsBoard — hover e toque na linha', () => {
  it('hover de mouse na linha do ranking dispara o prefetch e a animação', () => {
    const onSelectHero = vi.fn()
    const { container } = render(<RankingsBoard onSelectHero={onSelectHero} />)
    const rowLink = container.querySelector<HTMLAnchorElement>('a.ranking-row-body')!

    fireEvent.pointerOver(rowLink, { pointerType: 'mouse' })

    expect(rowLink.className).toContain('is-hovering')
    expect(prefetchMock()).toHaveBeenCalledWith('peni-parker')
  })

  it('a animação do hover expira depois do linger configurado', () => {
    vi.useFakeTimers()
    const onSelectHero = vi.fn()
    const { container } = render(<RankingsBoard onSelectHero={onSelectHero} />)
    const rowLink = container.querySelector<HTMLAnchorElement>('a.ranking-row-body')!

    fireEvent.pointerOver(rowLink, { pointerType: 'mouse' })
    expect(rowLink.className).toContain('is-hovering')

    fireEvent.pointerOut(rowLink, { pointerType: 'mouse', relatedTarget: null })
    act(() => vi.advanceTimersByTime(HOVER_LINGER_MS - 10))
    expect(rowLink.className).toContain('is-hovering')

    act(() => vi.advanceTimersByTime(10))
    expect(rowLink.className).not.toContain('is-hovering')
  })

  it('primeiro toque arma a linha sem navegar; o segundo abre o guia', () => {
    const onSelectHero = vi.fn((_, event) => event?.preventDefault())
    const { container } = render(<RankingsBoard onSelectHero={onSelectHero} />)
    const rowLink = container.querySelector<HTMLAnchorElement>('a.ranking-row-body')!

    fireEvent.pointerDown(rowLink, { pointerType: 'touch' })
    fireEvent.pointerOver(rowLink, { pointerType: 'touch' })
    fireEvent.click(rowLink)

    expect(onSelectHero).not.toHaveBeenCalled()
    expect(rowLink.className).toContain('is-armed')
    expect(prefetchMock()).toHaveBeenCalledWith('peni-parker')

    fireEvent.click(rowLink)

    expect(onSelectHero).toHaveBeenCalledTimes(1)
    expect(onSelectHero.mock.calls[0][0]).toBe('peni-parker')
  })
})
