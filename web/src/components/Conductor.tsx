import { useEffect, useId, useRef } from 'react'
import { cn } from '@/lib/utils'

/* The chimp conductor from the landing page (index.html): three cut-out parts,
   a painted white tie and a baton. The images live in public/brand/conductor. */
const PARTS = {
  c3_body: [217, 236, 738, 881],
  c3_upper: [647, 336, 409, 263],
  c3_fore: [846, 0, 364, 501],
} as const

function Part({ k }: { k: keyof typeof PARTS }) {
  const [x, y, width, height] = PARTS[k]
  return <image href={`/brand/conductor/${k}.webp`} x={x} y={y} width={width} height={height} />
}

const f = (n: number) => n.toFixed(2)

/** Sets the waving pose for time t (seconds). SVG transform attributes keep the pivots exact. */
function pose(t: number, ch: SVGGElement, up: SVGGElement, fo: SVGGElement) {
  const s = Math.sin((t * 2 * Math.PI) / 1.6)
  const flick = Math.sin((t * 2 * Math.PI) / 0.8)
  up.setAttribute('transform', `rotate(${f(-4 + 9 * s)} 705 450)`)
  fo.setAttribute('transform', `rotate(${f(-6 + 16 * s + 5 * flick)} 1010 470)`)
  ch.setAttribute('transform', `translate(7,${f(52 - Math.abs(s) * 1.4)}) scale(.2) rotate(${f(s * 1.2)} 560 1110)`)
}

/** The waving conductor on its podium. Still under reduced motion and while the tab is hidden. */
export function Conductor({ className }: { className?: string }) {
  const id = 'jm' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const ch = useRef<SVGGElement>(null)
  const up = useRef<SVGGElement>(null)
  const fo = useRef<SVGGElement>(null)

  useEffect(() => {
    const [c, u, o] = [ch.current, up.current, fo.current]
    if (!c || !u || !o) return
    let acc = 0.4
    pose(acc, c, u, o)
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    let t0 = 0
    const frame = (now: number) => {
      if (t0) acc += Math.min(0.1, (now - t0) / 1000)
      t0 = now
      pose(acc, c, u, o)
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
  }, [])

  return (
    <svg viewBox="0 0 300 300" className={cn('block overflow-visible', className)} aria-hidden="true" focusable="false">
      <defs>
        <filter id={`${id}-soft`} x="-10%" y="-10%" width="120%" height="125%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#17201A" floodOpacity=".18" />
        </filter>
        <linearGradient id={`${id}-shirt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9d9d6" />
          <stop offset=".35" stopColor="#fafaf8" />
          <stop offset="1" stopColor="#bdbdb8" />
        </linearGradient>
        <linearGradient id={`${id}-silk`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a3a40" />
          <stop offset=".5" stopColor="#0c0c0f" />
          <stop offset="1" stopColor="#232328" />
        </linearGradient>
      </defs>
      <ellipse cx="150" cy="290" rx="112" ry="9" fill="#17201A" opacity=".12" />
      <rect x="40" y="280" width="220" height="16" rx="8" fill="var(--fur)" />
      <rect x="32" y="272" width="236" height="14" rx="7" fill="var(--amber)" />
      <g filter={`url(#${id}-soft)`}>
        <g ref={ch} transform="translate(7,52) scale(.2)">
          <g>
            <Part k="c3_body" />
            <path d="M470,512 C520,530 600,530 655,508 L612,735 C590,760 560,760 545,735Z" fill={`url(#${id}-shirt)`} />
            <path d="M470,512 C500,560 535,610 560,700 L545,735 C520,650 490,580 452,530Z" fill="#0d0d10" opacity=".85" />
            <path d="M655,508 C630,560 600,620 580,700 L600,735 C620,660 645,590 672,528Z" fill="#0d0d10" opacity=".85" />
            <path d="M512,508 L560,540 L612,505 L600,545 L560,552 L522,546Z" fill="#f4efe6" />
            <g transform="translate(562,548)" fill={`url(#${id}-silk)`}>
              <path d="M0,0 C-20,-26 -52,-30 -64,-22 C-72,-4 -70,10 -62,24 C-48,30 -20,24 0,0Z" />
              <path d="M0,0 C20,-26 52,-30 64,-22 C72,-4 70,10 62,24 C48,30 20,24 0,0Z" />
              <rect x="-12" y="-14" width="24" height="26" rx="8" />
            </g>
          </g>
          <g ref={up}>
            <Part k="c3_upper" />
            <g ref={fo}>
              <line x1="1132" y1="62" x2="955" y2="-218" stroke="#17201A" strokeWidth="14" strokeLinecap="round" />
              <line x1="1132" y1="62" x2="955" y2="-218" stroke="#f6f1e4" strokeWidth="7" strokeLinecap="round" />
              <line x1="1128" y1="56" x2="1085" y2="-12" stroke="#7a5a3a" strokeWidth="15" strokeLinecap="round" />
              <Part k="c3_fore" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}
