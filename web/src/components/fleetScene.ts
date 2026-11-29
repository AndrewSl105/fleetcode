/* The fleet: three sailboats riding layered waves inside a round porthole
   (docs/brand/STYLE.md section 5). The landing page (index.html) inlines the
   same scene in plain JS; keep the two in step. Boats sail right, so the
   water moves left; each boat sits on its own wave and pitches with its slope. */

type Wave = { base: number; amp: number; len: number; speed: number; fill: string }
type Boat = { x: number; scale: number; hull: string; sail: string; jib: string; edge: string; sink: number }

const WAVES: Wave[] = [
  { base: 184, amp: 3.5, len: 90, speed: 18, fill: '#D5DFEE' },
  { base: 206, amp: 4.5, len: 112, speed: 26, fill: '#9DB2D6' },
  { base: 234, amp: 6, len: 140, speed: 36, fill: '#1B2F5B' },
]

// One boat per wave, back to front: small and pale far away, the navy flagship in front.
const BOATS: Boat[] = [
  { x: 82, scale: 0.42, hull: '#8FA3C7', sail: '#F7F9FC', jib: '#E6ECF7', edge: '#8FA3C7', sink: 2 },
  { x: 220, scale: 0.56, hull: '#3E5A92', sail: '#FFFFFF', jib: '#E6ECF7', edge: '#3E5A92', sink: 3 },
  { x: 146, scale: 0.92, hull: '#14213F', sail: '#FFFFFF', jib: '#DCE5F3', edge: '#1B2F5B', sink: 4 },
]

const TAU = Math.PI * 2
const f = (n: number) => n.toFixed(2)
const waveY = (w: Wave, x: number, t: number) => w.base + w.amp * Math.sin((TAU * (x + w.speed * t)) / w.len)
const waveSlope = (w: Wave, x: number, t: number) => ((w.amp * TAU) / w.len) * Math.cos((TAU * (x + w.speed * t)) / w.len)

function wavePath(w: Wave, t: number) {
  let d = `M-10,300 L-10,${f(waveY(w, -10, t))}`
  for (let x = -4; x <= 310; x += 6) d += ` L${x},${f(waveY(w, x, t))}`
  return d + ' L310,300 Z'
}

/** A boat with its waterline at y=0, bow to the right. */
function boatMarkup(b: Boat) {
  return (
    `<path d="M-36,-9 L38,-9 Q34,0 26,5 L-30,5 Q-35,0 -36,-9Z" fill="${b.hull}"/>` +
    `<line x1="8" y1="-9" x2="8" y2="-84" stroke="${b.edge}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M5,-80 L5,-15 L-32,-15Z" fill="${b.sail}" stroke="${b.edge}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M11,-74 L11,-15 L34,-15Z" fill="${b.jib}" stroke="${b.edge}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path class="flag" d="M8,-84 L24,-80 L8,-76Z" fill="#2F5A9E"/>`
  )
}

export type FleetPose = (t: number) => void

/** Fills svg (viewBox 0 0 300 300) with the scene and returns the function that poses it at t seconds. */
export function mountFleet(svg: SVGSVGElement, id: string): FleetPose {
  let body = ''
  WAVES.forEach((_, i) => {
    body += `<g class="boat">${boatMarkup(BOATS[i])}</g><path class="wave"/>`
  })
  svg.innerHTML =
    `<defs><clipPath id="${id}-port"><circle cx="150" cy="150" r="146"/></clipPath></defs>` +
    `<circle cx="150" cy="150" r="146" fill="#F7F9FC"/>` +
    `<g clip-path="url(#${id}-port)"><circle cx="212" cy="96" r="24" fill="#E2E9F5"/>${body}</g>` +
    `<circle cx="150" cy="150" r="146" fill="none" stroke="#D5DBE5" stroke-width="3"/>`
  const boats = [...svg.querySelectorAll<SVGGElement>('.boat')]
  const waves = [...svg.querySelectorAll<SVGPathElement>('.wave')]
  const flags = [...svg.querySelectorAll<SVGPathElement>('.flag')]
  waves.forEach((p, i) => p.setAttribute('fill', WAVES[i].fill))

  return (t: number) => {
    WAVES.forEach((w, i) => {
      const b = BOATS[i]
      waves[i].setAttribute('d', wavePath(w, t))
      const y = waveY(w, b.x, t) + b.sink * b.scale
      const tilt = Math.atan(waveSlope(w, b.x, t)) * (180 / Math.PI) * 0.7
      boats[i].setAttribute('transform', `translate(${f(b.x)},${f(y)}) rotate(${f(tilt)}) scale(${b.scale})`)
      // The pennant flutters: a quick scale along its length, pinned at the mast.
      const flap = 0.75 + 0.25 * Math.sin(t * TAU * 2.4 + i)
      flags[i].setAttribute('transform', `translate(8,0) scale(${f(flap)},1) translate(-8,0)`)
    })
  }
}
