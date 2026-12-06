// Small hand-made SVG charts for the progress page. One series each, so one hue (--link);
// the title names the series, and every mark has a hover tooltip.
import { useState } from 'react'

const fmtDay = (d) => new Date(d + 'T00:00:00').toLocaleDateString(undefined, { day: 'numeric', month: 'short' })

// Average score per day. Days without answers are gaps, not zeros.
export function TrendChart({ data }) {
  const [hover, setHover] = useState(null)
  const W = 640
  const H = 190
  const pad = { l: 34, r: 12, t: 12, b: 24 }
  const iw = W - pad.l - pad.r
  const ih = H - pad.t - pad.b
  const x = (i) => pad.l + (i / (data.length - 1)) * iw
  const y = (v) => pad.t + ih - (v / 100) * ih

  // split into runs of consecutive days that have data
  const runs = []
  let run = []
  data.forEach((d, i) => {
    if (d.avg == null) {
      if (run.length) runs.push(run)
      run = []
    } else run.push([i, d.avg])
  })
  if (run.length) runs.push(run)

  const h = hover != null ? data[hover] : null
  return (
    <div className="chart" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Average interview score per day, last 30 days">
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="grid" />
            <text x={pad.l - 6} y={y(v) + 4} className="axis" textAnchor="end">{v}%</text>
          </g>
        ))}
        {[0, 14, 29].map((i) => (
          <text key={i} x={x(i)} y={H - 6} className="axis" textAnchor={i === 0 ? 'start' : i === 29 ? 'end' : 'middle'}>
            {fmtDay(data[i].day)}
          </text>
        ))}
        {runs.map((r, k) =>
          r.length > 1 ? (
            <polyline key={k} className="line" points={r.map(([i, v]) => `${x(i)},${y(v)}`).join(' ')} />
          ) : null,
        )}
        {data.map((d, i) =>
          d.avg == null ? null : <circle key={i} cx={x(i)} cy={y(d.avg)} r={hover === i ? 5 : 4} className="dot" />,
        )}
        {hover != null && <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={pad.t + ih} className="crosshair" />}
        {/* wide invisible hit areas, one per day */}
        {data.map((d, i) => (
          <rect key={i} x={x(i) - iw / 60} y={pad.t} width={iw / 30} height={ih} fill="transparent" onMouseEnter={() => setHover(i)} />
        ))}
      </svg>
      {h && (
        <div className="tip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <strong>{fmtDay(h.day)}</strong>
          <br />
          {h.avg == null ? 'no answers' : `${h.avg}% average · ${h.count} answer${h.count === 1 ? '' : 's'}`}
        </div>
      )}
    </div>
  )
}

// Average per section as horizontal bars, weakest first.
export function SectionBars({ rows, nameOf }) {
  return (
    <ul className="bars" aria-label="Average score by section">
      {rows.map((r) => (
        <li key={r.section} title={`${nameOf(r.section)}: ${r.avg}% over ${r.count} answer${r.count === 1 ? '' : 's'}`}>
          <span className="bars-label">{nameOf(r.section)}</span>
          <span className="bars-track">
            <i style={{ width: `${Math.max(2, r.avg)}%` }} />
          </span>
          <span className="bars-value">
            {r.avg}% <span className="muted">· {r.count}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

// Last 12 weeks of activity, one square per day. Darker = more answers and reviews.
export function ActivityGrid({ days, tzToday }) {
  const counts = Object.fromEntries(days.map((d) => [d.day, d.count]))
  const end = new Date(tzToday + 'T00:00:00')
  const cells = []
  // start on the Monday 11 weeks before this week's Monday
  const dow = (end.getDay() + 6) % 7
  const start = new Date(end)
  start.setDate(end.getDate() - dow - 7 * 11)
  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    cells.push({ key, n: counts[key] || 0 })
  }
  const level = (n) => (n === 0 ? 0 : n < 3 ? 1 : n < 6 ? 2 : n < 12 ? 3 : 4)
  return (
    <div className="heat-wrap">
      <div className="heat" role="img" aria-label="Activity in the last 12 weeks">
        {cells.map((c) => (
          <i key={c.key} className={`l${level(c.n)}`} title={`${fmtDay(c.key)}: ${c.n ? `${c.n} answer${c.n === 1 ? '' : 's'} or reviews` : 'nothing'}`} />
        ))}
      </div>
      <div className="heat-legend muted small">
        less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> more
      </div>
    </div>
  )
}
