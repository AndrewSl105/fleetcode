import { useEffect, useId, useRef } from 'react'
import { cn } from '@/lib/utils'
import { mountFleet } from './fleetScene'

/** The sailing fleet from the landing page. Still under reduced motion and while the tab is hidden. */
export function Fleet({ className }: { className?: string }) {
  const id = 'fp' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const pose = mountFleet(svg, id)
    let acc = 0.6
    pose(acc)
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let t0 = 0
    const frame = (now: number) => {
      if (t0) acc += Math.min(0.1, (now - t0) / 1000)
      t0 = now
      pose(acc)
      raf = requestAnimationFrame(frame)
    }
    const run = () => {
      if (!raf && !document.hidden) {
        t0 = 0
        raf = requestAnimationFrame(frame)
      }
    }
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf)
        raf = 0
      } else run()
    }
    document.addEventListener('visibilitychange', onVisibility)
    run()
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [id])

  return <svg ref={ref} viewBox="0 0 300 300" className={cn('block', className)} aria-hidden="true" focusable="false" />
}
