// Renders `code` spans inside question titles.
export default function InlineText({ text }) {
  const parts = text.split(/(`[^`]+`)/g)
  return parts.map((p, i) =>
    p.startsWith('`') && p.endsWith('`') && p.length > 2 ? <code key={i} className="icode">{p.slice(1, -1)}</code> : p,
  )
}
