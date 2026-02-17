import { useState } from 'react'

export default function Contact({ whatsapp, phone, email, address, mapEmbed }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const waLink = `https://wa.me/${whatsapp}`

  function onSubmit(e) {
    e.preventDefault()
    // Supabase integration point:
    // - Create a table `leads` with columns: name, email, message, created_at
    // - Use supabase-js to insert form data here
    // - Optionally trigger an edge function to notify via email/WhatsApp
    // For now, this is a placeholder handler:
    console.log('Lead submitted:', form)
    alert('Thank you! We will contact you shortly.')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="card p-6">
        <h3 className="font-semibold text-lg">Contact Us</h3>
        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-sm text-muted mb-1">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full rounded-md border border-border p-3 bg-white"
              placeholder="Jane Doe"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-md border border-border p-3 bg-white"
              placeholder="jane@example.com"
            />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Message</label>
            <textarea
              required
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-md border border-border p-3 bg-white"
              placeholder="Tell us about your project"
            />
          </div>
          <button type="submit" className="btn btn-secondary w-full">Send Message</button>
        </form>

        <div className="mt-6 space-y-2 text-sm">
          <div className="text-muted">Phone: <a href={`tel:${phone}`} className="text-foreground">{phone}</a></div>
          <div className="text-muted">Email: <a href={`mailto:${email}`} className="text-foreground">{email}</a></div>
          <div className="text-muted">Address: <span className="text-foreground">{address}</span></div>
          <div className="pt-2">
            <a href={waLink} target="_blank" rel="noreferrer" className="btn btn-primary w-full">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="rounded-xl overflow-hidden border border-border min-h-[300px]">
        <iframe
          title="Location"
          src={mapEmbed}
          width="100%"
          height="100%"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </div>
  )
}

