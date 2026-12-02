import { createScope, stagger, waapi } from 'animejs' // Scoped cleanup, staggered delays, and compositor-driven animations
import { useLayoutEffect } from 'react' // Runs before paint so hidden start states never flash
import type { RefObject } from 'react' // Root element reference typing
import { flushSync } from 'react-dom' // Applies a state change synchronously inside a view transition

// CONSTANTS
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)' // Visitors who ask the OS for less motion
const BLOCK_SELECTOR = '[data-enter]' // Large panels that rise one after another
const ITEM_SELECTOR = '[data-enter-item]' // Small cards that follow once the panels are moving
const ENTER_EASE = 'outQuint' // Long, gentle deceleration; matches --ease-smooth in index.css
const DIALOG_OVERLAY_SELECTOR = '[data-dialog-overlay]' // Dimmed layer behind a modal
const DIALOG_PANEL_SELECTOR = '[data-dialog-panel]' // The modal card itself
const DIALOG_ITEM_SELECTOR = '[data-dialog-item]' // Modal content that cascades in after the panel

// FUNCTIONS
// Checks the OS-level reduced motion preference at call time
function prefersReducedMotion(): boolean {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

// Cross-fades the whole page while a state change (language, XMB color) is applied;
// falls back to an instant change where the View Transitions API is missing or motion is reduced
export function runSmoothTransition(applyChange: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    applyChange()

    return
  }

  document.startViewTransition(() => flushSync(applyChange))
}

// Opens a modal: the backdrop fades in, the panel rises with a slight zoom, and its content cascades
export function animateDialogIn(dialog: HTMLDialogElement) {
  const overlay = dialog.querySelector<HTMLElement>(DIALOG_OVERLAY_SELECTOR)
  const panel = dialog.querySelector<HTMLElement>(DIALOG_PANEL_SELECTOR)

  if (!overlay || !panel || prefersReducedMotion()) {
    return
  }

  waapi.animate(overlay, { opacity: [0, 1], duration: 320, ease: 'outQuad' })
  waapi.animate(panel, {
    opacity: [0, 1],
    transform: ['translateY(24px) scale(0.96)', 'translateY(0px) scale(1)'],
    duration: 560,
    ease: ENTER_EASE,
  })
  waapi.animate(dialog.querySelectorAll(DIALOG_ITEM_SELECTOR), {
    opacity: [0, 1],
    transform: ['translateY(10px)', 'translateY(0px)'],
    duration: 480,
    delay: stagger(60, { start: 140 }),
    ease: ENTER_EASE,
  })
}

// Plays the modal exit (faster than the entrance) and resolves once it has finished
export function animateDialogOut(dialog: HTMLDialogElement): Promise<void> {
  const overlay = dialog.querySelector<HTMLElement>(DIALOG_OVERLAY_SELECTOR)
  const panel = dialog.querySelector<HTMLElement>(DIALOG_PANEL_SELECTOR)

  if (!overlay || !panel || prefersReducedMotion()) {
    return Promise.resolve()
  }

  waapi.animate(overlay, { opacity: [1, 0], duration: 240, ease: 'inQuad' })
  const panelExit = waapi.animate(panel, {
    opacity: [1, 0],
    transform: ['translateY(0px) scale(1)', 'translateY(12px) scale(0.97)'],
    duration: 240,
    ease: 'inQuad',
  })

  return new Promise((resolve) => {
    panelExit.then(() => resolve())
  })
}

// ENTRY POINT
// Plays a section entrance on mount through the Web Animations API (transform and opacity only,
// so the browser runs it off the main thread) and reverts every inline style on unmount
export function useEnterAnimation(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current

    if (!root) {
      return
    }

    const scope = createScope({
      root: rootRef,
      mediaQueries: { reduceMotion: REDUCED_MOTION_QUERY },
    }).add((self) => {
      // Skip motion entirely when the visitor prefers it; content is already visible
      if (self?.matches.reduceMotion) {
        return
      }

      // Panels rise in sequence over a short distance
      if (root.querySelector(BLOCK_SELECTOR)) {
        waapi.animate(BLOCK_SELECTOR, {
          opacity: [0, 1],
          transform: ['translateY(14px)', 'translateY(0px)'],
          duration: 700,
          delay: stagger(80),
          ease: ENTER_EASE,
        })
      }

      // Cards follow with a short cascade, capped so long grids do not drag on; no scaling, which blurs text mid-flight
      if (root.querySelector(ITEM_SELECTOR)) {
        const itemCount = root.querySelectorAll(ITEM_SELECTOR).length
        const itemGap = Math.min(24, 520 / itemCount) // Milliseconds between cards; whole cascade stays near half a second

        waapi.animate(ITEM_SELECTOR, {
          opacity: [0, 1],
          transform: ['translateY(8px)', 'translateY(0px)'],
          duration: 600,
          delay: stagger(itemGap, { start: 180 }),
          ease: ENTER_EASE,
        })
      }
    })

    return () => scope.revert()
  }, [rootRef])
}
