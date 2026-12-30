'use client'

import { useState } from 'react'

const presets = { Sofa: [200, 85], 'Double bed': [160, 110], Sideboard: [150, 80], Desk: [120, 75], 'Empty wall': [250, 0] } as const
type Preset = keyof typeof presets
const IN = 2.54
const field = 'mt-2 w-full h-12 rounded-lg border border-border bg-background px-3 text-foreground text-base'

const WallArtCalculator = () => {
  const [cm, setCm] = useState(true)
  const [place, setPlace] = useState<Preset>('Sofa')
  const [width, setWidth] = useState('200')
  const [back, setBack] = useState('85')
  const [count, setCount] = useState(1)

  const shown = (v: number, metric = cm) => Math.round(metric ? v : v / IN)
  const choose = (p: Preset) => {
    setPlace(p)
    setWidth(String(shown(presets[p][0])))
    setBack(String(shown(presets[p][1])))
  }
  const swap = (metric: boolean) => {
    if (metric === cm) return
    const convert = (s: string) => (parseFloat(s) >= 0 ? String(Math.round(metric ? parseFloat(s) * IN : parseFloat(s) / IN)) : s)
    setWidth(convert(width))
    setBack(convert(back))
    setCm(metric)
  }

  const k = cm ? 1 : IN
  const w = parseFloat(width) * k
  const b = parseFloat(back) * k
  const wall = place === 'Empty wall'
  const valid = w > 0 && (wall || b >= 0)
  // Furniture: two-thirds to three-quarters. Bare wall: about 60 to 75 percent.
  const low = w * (wall ? 0.6 : 2 / 3)
  const high = w * 0.75
  const gap = 6
  const each = (total: number) => (total - gap * (count - 1)) / count
  const unit = cm ? 'cm' : 'in'
  const range = (x: number, y: number) => `${shown(x)}–${shown(y)} ${unit}`

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 my-4">
      <p className="font-heading text-lg mb-6">Wall Art Size Calculator</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Hanging above
          <select className={field} value={place} onChange={(e) => choose(e.target.value as Preset)}>
            {Object.keys(presets).map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Units
          <select className={field} value={cm ? 'cm' : 'in'} onChange={(e) => swap(e.target.value === 'cm')}>
            <option value="cm">Centimeters</option>
            <option value="in">Inches</option>
          </select>
        </label>
        <label className="text-sm font-semibold">
          {wall ? 'Wall width' : 'Furniture width'}, {unit}
          <input className={field} inputMode="decimal" value={width} onChange={(e) => setWidth(e.target.value)} />
        </label>
        {!wall && (
          <label className="text-sm font-semibold">
            Furniture height, {unit}
            <input className={field} inputMode="decimal" value={back} onChange={(e) => setBack(e.target.value)} />
          </label>
        )}
        <label className="text-sm font-semibold">
          Pieces side by side
          <select className={field} value={count} onChange={(e) => setCount(Number(e.target.value))}>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <div aria-live="polite" className="mt-8 pt-6 border-t border-border">
        {valid && each(low) > 5 ? (
          <>
            <p className="text-sm text-muted-foreground">Total width of the art</p>
            <p className="font-heading text-[clamp(1.8rem,5vw,2.8rem)] text-primary mb-4">{range(low, high)}</p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
              {count > 1 && (
                <li>
                  Each piece {range(each(low), each(high))} wide, frame included, with {shown(gap)} {unit} between them.
                </li>
              )}
              {wall ? (
                <li>Center of the art {range(145, 152)} from the floor.</li>
              ) : (
                <li>
                  Bottom edge {range(b + 15, b + 25)} from the floor, which is {range(15, 25)} above the furniture.
                </li>
              )}
            </ul>
          </>
        ) : (
          <p className="text-muted-foreground">Enter a larger width, or choose fewer pieces.</p>
        )}
      </div>
    </div>
  )
}

export default WallArtCalculator
