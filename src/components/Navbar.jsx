import { useState } from 'react'

export default function Navbar({ logo, links, cta }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-card/80 backdrop-blur border-b border-border">
      <nav className="container flex items-center justify-between py-4">
        <a href="#home" className="text-xl font-bold tracking-tight">{logo}</a>
        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded border border-border"
          onClick={() => setOpen(!open)}
        >
          <div className="w-5 h-0.5 bg-foreground mb-1" />
          <div className="w-5 h-0.5 bg-foreground mb-1" />
          <div className="w-5 h-0.5 bg-foreground" />
        </button>
        <ul className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="text-sm text-muted hover:text-foreground transition-colors">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href={cta.href} className="btn btn-secondary">{cta.label}</a>
          </li>
        </ul>
      </nav>
      {open && (
        <div className="md:hidden border-t border-border">
          <ul className="container py-4 space-y-3">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-muted hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={cta.href} onClick={() => setOpen(false)} className="btn btn-secondary w-full">{cta.label}</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}

