import Image from 'next/image'
import { Container } from '@/components/ui/Container'

/** Generic inner-page hero: the same red-washed photo band as the solution
 *  pages, with an eyebrow, title and optional lead (no CTA). */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  image = '/figma/hero-bg.png',
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  image?: string
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image src={image} alt="" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#7d0a0d]/95 via-[#b0151a]/85 to-[#7d0a0d]/60" />
      </div>
      <Container className="pb-14 pt-[150px] text-white sm:pt-[170px] lg:pb-20">
        <div className="max-w-[960px]">
          {eyebrow && (
            <span className="text-[13px] font-bold uppercase tracking-[0.18em] text-white/80">{eyebrow}</span>
          )}
          <h1 className="mt-5 text-[clamp(32px,4.6vw,64px)] font-extrabold leading-[1.02]">{title}</h1>
          {subtitle && (
            <p className="mt-6 max-w-[760px] text-[clamp(16px,1.4vw,21px)] leading-snug text-white/90">
              {subtitle}
            </p>
          )}
        </div>
      </Container>
    </section>
  )
}
