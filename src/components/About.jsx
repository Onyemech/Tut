import useReveal from '../hooks/useReveal'
import SafeImage from './SafeImage'

export default function About({ title, bullets, imageUrl }) {
  const r1 = useReveal(0)
  const r2 = useReveal(150)
  return (
    <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
      <div ref={r1}>
        <h2 className="text-2xl md:text-3xl font-bold">{title}</h2>
        <ul className="mt-4 space-y-3">
          {bullets.map((b) => (
            <li key={b} className="flex items-start gap-3">
              <span className="mt-1 inline-block w-2.5 h-2.5 rounded-full bg-accent" />
              <span className="text-muted">{b}</span>
            </li>
          ))}
        </ul>
      </div>
      <div ref={r2}>
        <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-border shadow-soft bg-card">
          <SafeImage
            src={imageUrl}
            alt="About visual"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  )
}
