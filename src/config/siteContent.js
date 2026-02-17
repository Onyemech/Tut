const siteContent = {
  businessName: 'Your Business',
  theme: {
    primary: '15 23 42',
    accent: '34 197 94',
    background: '250 250 250',
    foreground: '15 23 42',
    muted: '100 116 139',
    card: '255 255 255',
    border: '226 232 240'
  },
  nav: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' }
    ],
    cta: { label: 'Get Started', href: '#cta' }
  },
  hero: {
    headline: 'Helping Businesses Grow Online',
    subtext: 'A clean, fast, and conversion-focused website template that adapts to any industry.',
    primaryCta: { label: 'Chat on WhatsApp', href: 'https://wa.me/2348158025887' },
    secondaryCta: { label: 'Learn More', href: '#services' },
    imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1400&auto=format&fit=crop'
  },
  services: [
    { icon: 'growth', title: 'Digital Strategy', desc: 'Clear roadmaps to grow your business online.' },
    { icon: 'web', title: 'Web Design', desc: 'Beautiful, mobile-first, SEO-friendly websites.' },
    { icon: 'speed', title: 'Performance', desc: 'Fast loading, optimized assets, and best practices.' },
    { icon: 'seo', title: 'SEO Basics', desc: 'Structured content for better search visibility.' },
    { icon: 'support', title: 'Ongoing Support', desc: 'Flexible plans to keep you ahead.' },
    { icon: 'integration', title: 'Future Integrations', desc: 'Ready for CRM, payments, and Supabase.' }
  ],
  about: {
    title: 'Why Choose Us',
    bullets: [
      'Premium, modern design with clean spacing',
      'Mobile-first and performance focused',
      'Built to be customized quickly',
      'Structured for future Supabase integration'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1529336953121-a9bf4e8d6c3f?q=80&w=1400&auto=format&fit=crop'
  },
  testimonials: [
    { name: 'Amina O.', role: 'Clinic Manager', text: 'Clean and fast. Patients find us easily and book faster.', rating: 5 },
    { name: 'Chinedu E.', role: 'Logistics Owner', text: 'Professional look. Our inquiries doubled within weeks.', rating: 5 },
    { name: 'Bola A.', role: 'School Admin', text: 'Easy to update and works great on phones.', rating: 4 }
  ],
  cta: {
    title: 'Ready to Grow Your Business?',
    subtitle: 'Let’s set up a clean, fast website tailored to your goals.'
  },
  contact: {
    whatsapp: '2348158025887',
    phone: '+234 801 234 5678',
    email: 'hello@example.com',
    address: 'Lagos, Nigeria',
    mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.058716399058!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zNsKwMzEnMjguMCJOIDPCsDIyJzQ0LjQiRQ!5e0!3m2!1sen!2sng!4v0000000000000'
  },
  footer: {
    links: [
      { label: 'Home', href: '#home' },
      { label: 'Services', href: '#services' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' }
    ],
    socials: [
      { label: 'Twitter', href: '#' },
      { label: 'Facebook', href: '#' },
      { label: 'Instagram', href: '#' }
    ],
    copyright: `© ${new Date().getFullYear()} Your Business. All rights reserved.`
  }
}

export default siteContent
