export default function Footer({ links, socials, copyright }) {
  return (
    <footer className="border-t border-border mt-16">
      <div className="container py-10 grid md:grid-cols-3 gap-8">
        <div>
          <div className="text-xl font-bold">Your Business</div>
          <p className="text-sm text-muted mt-2">Premium, fast, and easy to customize.</p>
        </div>
        <div>
          <div className="font-semibold mb-3">Quick Links</div>
          <ul className="space-y-2 text-sm">
            {links.map((l) => (
              <li key={l.label}><a href={l.href} className="text-muted hover:text-foreground">{l.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-3">Social</div>
          <div className="flex gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="px-3 py-2 rounded-md border border-border text-sm hover:bg-background">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container py-6 text-xs text-muted flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>{copyright}</div>
          <a
            href="https://calebo.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-muted hover:text-foreground underline decoration-transparent hover:decoration-current"
          >
            Made by Caleb
          </a>
        </div>
      </div>
    </footer>
  )
}
