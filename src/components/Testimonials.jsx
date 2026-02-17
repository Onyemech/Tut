function Stars({ count = 5 }) {
  return (
    <div className="flex gap-0.5 text-accent">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="w-4 h-4 fill-current">
          <path d="M10 1l2.6 5.3L18 7.2l-4 3.9.9 5.6L10 14.8 5.1 16.7l.9-5.6L2 7.2l5.4-.9z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials({ items }) {
  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold">What Clients Say</h2>
        <p className="text-muted mt-2">Real results from Nigerian businesses.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {items.map((t) => (
          <div key={t.name} className="card p-6">
            <Stars count={t.rating} />
            <p className="mt-3 text-sm text-muted">“{t.text}”</p>
            <div className="mt-4 font-semibold">{t.name}</div>
            <div className="text-xs text-muted">{t.role}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

