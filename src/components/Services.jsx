function Icon({ name, className = 'w-6 h-6' }) {
  const common = { className, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }
  switch (name) {
    case 'growth':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M3 20h18"/><path d="M7 20V10l3 3 5-5 3 3"/><path d="M14 11l5-5"/></svg>)
    case 'web':
      return (<svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a15 15 0 010 18"/><path d="M12 3a15 15 0 000 18"/></svg>)
    case 'speed':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M21 12a9 9 0 10-9 9"/><path d="M13.5 10.5l5-3"/><path d="M12 6v3"/></svg>)
    case 'seo':
      return (<svg viewBox="0 0 24 24" {...common}><path d="M3 4h18v12H3z"/><path d="M3 16l4 4h14"/><path d="M7 8h6"/></svg>)
    case 'support':
      return (<svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="9"/><path d="M8 15h8M8 12h8M8 9h8"/></svg>)
    case 'integration':
      return (<svg viewBox="0 0 24 24" {...common}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><path d="M10 7l4 4"/></svg>)
    default:
      return (<svg viewBox="0 0 24 24" {...common}><circle cx="12" cy="12" r="9"/></svg>)
  }
}

export default function Services({ items }) {
  return (
    <div>
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold">Services</h2>
        <p className="text-muted mt-2">Everything you need to create trust and convert.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((s, i) => (
          <div key={s.title} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center">
              <Icon name={s.icon} />
            </div>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

