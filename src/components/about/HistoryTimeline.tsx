import Image from 'next/image'
import { Container } from '@/components/ui/Container'
import type { HistoryContent } from '@/content/about'

export function HistoryTimeline({ history }: { history: HistoryContent }) {
  return (
    <>
      <section className="bg-white py-14 lg:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            {history.intro.map((p) => (
              <p key={p} className="mt-5 max-w-[820px] text-[clamp(16px,1.2vw,19px)] leading-relaxed text-body first:mt-0">
                {p}
              </p>
            ))}
          </div>
          <div className="h-fit rounded-[30px] bg-brand px-8 py-10 text-white">
            <p className="text-[clamp(22px,2vw,30px)] font-extrabold leading-tight">{history.stat}</p>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <ol className="relative flex flex-col gap-10 border-l-2 border-line pl-8 lg:pl-12">
            {history.milestones.map((m) => (
              <li key={m.year} className="relative">
                <span className="absolute -left-[41px] top-2 size-4 rounded-full border-4 border-surface bg-brand lg:-left-[57px]" />
                <h2 className="text-[clamp(28px,3vw,44px)] font-extrabold leading-none text-brand">{m.year}</h2>
                <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px] lg:gap-10">
                  <div className="flex flex-col gap-5">
                    {m.items.map((it) => (
                      <div key={it.title}>
                        <h3 className="text-[clamp(18px,1.4vw,22px)] font-extrabold text-ink">{it.title}</h3>
                        <p className="mt-2 max-w-[760px] text-[clamp(15px,1.1vw,18px)] leading-relaxed text-body">{it.text}</p>
                      </div>
                    ))}
                  </div>
                  {m.image && (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px]">
                      <Image src={m.image} alt={m.items[0]?.title ?? m.year} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 320px" />
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  )
}
