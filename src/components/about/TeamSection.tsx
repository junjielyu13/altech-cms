import Image from 'next/image'
import { Container } from '@/components/ui/Container'
import type { TeamContent } from '@/content/about'

export function TeamSection({ team }: { team: TeamContent }) {
  return (
    <>
      <section className="bg-white py-14 lg:py-20">
        <Container className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-brand">{team.eyebrow}</span>
            {team.intro.map((p) => (
              <p key={p} className="mt-6 max-w-[620px] text-[clamp(16px,1.2vw,19px)] leading-relaxed text-body">
                {p}
              </p>
            ))}
          </div>
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[30px]">
            <Image src={team.groupPhoto} alt="Equipo Altech" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </Container>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <Container>
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {team.members.map((m) => (
              <li key={m.name} className="flex flex-col overflow-hidden rounded-[30px] bg-white shadow-[var(--shadow-card)]">
                <div className="relative aspect-square w-full bg-chip">
                  <Image src={m.photo} alt={m.name} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw" />
                </div>
                <div className="flex flex-1 flex-col gap-2 px-6 py-6">
                  <h3 className="text-[20px] font-extrabold leading-tight text-ink">{m.name}</h3>
                  <p className="text-[15px] leading-snug text-body">{m.role}</p>
                  {m.tag && (
                    <span className="mt-auto w-fit rounded-[48px] bg-brand px-3 py-1 text-[12px] font-bold tracking-[0.1em] text-white">
                      {m.tag}
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
