import { Container } from '@/components/ui/Container'
import type { TextBlock } from '@/content/pages'

/** Renders structured text blocks (headings, paragraphs, lists) for long-form
 *  pages such as the legal texts. Content shape mirrors a future rich-text
 *  field so it can be swapped for CMS data. */
export function Prose({
  blocks,
  note,
  footer,
}: {
  blocks: TextBlock[]
  note?: string
  footer?: React.ReactNode
}) {
  return (
    <section className="bg-white py-14 lg:py-20">
      <Container>
        <div className="max-w-[900px]">
          {note && (
            <p className="mb-10 rounded-[20px] bg-chip px-6 py-4 text-[15px] text-body">{note}</p>
          )}
          {blocks.map((b, i) => {
            if (b.type === 'h')
              return (
                <h2
                  key={i}
                  className="mt-12 text-[clamp(20px,1.8vw,28px)] font-extrabold leading-tight text-ink first:mt-0"
                >
                  {b.text}
                </h2>
              )
            if (b.type === 'h3')
              return (
                <h3 key={i} className="mt-8 text-[clamp(17px,1.3vw,21px)] font-extrabold text-ink">
                  {b.text}
                </h3>
              )
            if (b.type === 'table')
              return (
                <div key={i} className="mt-6 overflow-x-auto rounded-[20px] border border-line">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[14px] leading-snug text-body">
                    <tbody>
                      {b.rows.map((row, r) => (
                        <tr key={r} className={r === 0 ? 'bg-chip font-bold text-ink' : 'border-t border-line'}>
                          {row.map((cell, c) => (
                            <td key={c} className="px-4 py-3 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            if (b.type === 'ul')
              return (
                <ul key={i} className="mt-5 flex list-disc flex-col gap-2 pl-6 text-[clamp(15px,1.1vw,18px)] leading-relaxed text-body marker:text-brand">
                  {b.items.map((it, j) => (
                    <li key={j}>{it}</li>
                  ))}
                </ul>
              )
            return (
              <p key={i} className="mt-5 text-[clamp(15px,1.1vw,18px)] leading-relaxed text-body">
                {b.text}
              </p>
            )
          })}
          {footer}
        </div>
      </Container>
    </section>
  )
}
