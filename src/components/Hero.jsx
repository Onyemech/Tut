import useReveal from '../hooks/useReveal'
import SafeImage from './SafeImage'

export default function Hero({ headline, subtext, primaryCta, secondaryCta, imageUrl }) {
  const r1 = useReveal(0)
  const r2 = useReveal(150)
  const r3 = useReveal(300)
  return (
    <div className="container grid md:grid-cols-2 gap-8 md:gap-12 items-center py-16 md:py-24">
      <div ref={r1}>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
          {headline}
        </h1>
        <p className="mt-4 text-muted md:text-lg">
          {subtext}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a href={primaryCta.href} target="_blank" rel="noreferrer" className="btn btn-primary">
            {primaryCta.label}
          </a>
          <a href={secondaryCta.href} className="btn bg-card border border-border hover:bg-background">
            {secondaryCta.label}
          </a>
        </div>
      </div>
      <div ref={r2} className="relative">
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-border shadow-soft bg-card">
          <SafeImage
            src={imageUrl}
            alt="Hero visual"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div ref={r3} className="md:col-span-2"></div>
    </div>
  )
}
