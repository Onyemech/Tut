export default function CTA({ title, subtitle, whatsapp }) {
  const wa = `https://wa.me/${whatsapp}`
  return (
    <div className="rounded-2xl bg-primary text-white p-10 md:p-14 text-center">
      <h3 className="text-2xl md:text-3xl font-bold">{title}</h3>
      <p className="mt-3 text-white/80">{subtitle}</p>
      <div className="mt-6">
        <a href={wa} target="_blank" rel="noreferrer" className="btn btn-primary text-primary bg-white hover:opacity-90">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  )
}

