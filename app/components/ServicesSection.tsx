const services = [
  {
    icon: (
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="2" y="3" width="20" height="14" rx="2" stroke="#2563eb" strokeWidth="2"/>
        <path d="M8 21h8M12 17v4" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      </svg>`
    ),
    title: 'Landing Pages',
    tag: 'Most Popular',
    tagColor: '#2563eb',
    desc: 'High-converting landing pages engineered for your campaign goals. Every pixel crafted to guide visitors toward a single action.',
    features: ['Conversion-optimized layout', 'A/B test ready structure', 'Lightning fast (Core Web Vitals)', 'Analytics & heatmap ready'],
    from: 'From $499',
  },
  {
    icon: (
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" stroke="#2563eb" strokeWidth="2" strokeLinejoin="round"/>
        <path d="M3 6h18M16 10a4 4 0 01-8 0" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      </svg>`
    ),
    title: 'Ecommerce Stores',
    tag: 'Full Stack',
    tagColor: '#0891b2',
    desc: 'Complete online stores with product management, Stripe payments, order tracking, and a Supabase backend that scales.',
    features: ['Stripe payments integrated', 'Inventory management', 'Admin dashboard', 'Mobile-first checkout'],
    from: 'From $1,200',
  },
  {
    icon: (
      `<svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="#2563eb" strokeWidth="2"/>
        <path d="M12 8v4l3 3" stroke="#2563eb" strokeWidth="2" strokeLinecap="round"/>
      </svg>`
    ),
    title: 'Speed & Maintenance',
    tag: 'Ongoing',
    tagColor: '#7c3aed',
    desc: 'Site audits, performance optimization, and monthly retainer packages to keep your site fast, secure, and up to date.',
    features: ['Core Web Vitals audit', 'SEO technical fixes', 'Monthly updates', 'Priority support'],
    from: 'From $199/mo',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>What We Build</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
            Two specialties.<br />
            <span className="serif" style={{ color: 'var(--blue)' }}>One obsession.</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '520px', margin: '0 auto' }}>
            We don't do everything — we do landing pages and ecommerce exceptionally well.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => (
            <div key={s.title} className="card" style={{
              padding: '32px',
              background: i === 0 ? 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)' : 'white',
              border: i === 0 ? '1.5px solid #bfdbfe' : '1px solid var(--border)',
              position: 'relative', overflow: 'hidden'
            }}>
              {/* Top tag */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                <div style={{ width: '48px', height: '48px', background: 'white', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', flexShrink: 0 }}
                  dangerouslySetInnerHTML={{ __html: s.icon }} />
                <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: s.tagColor, background: s.tagColor + '15', padding: '4px 10px', borderRadius: '100px' }}>
                  {s.tag}
                </span>
              </div>

              <h3 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text)', marginBottom: '10px', letterSpacing: '-0.4px' }}>{s.title}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '24px' }}>{s.desc}</p>

              {/* Feature list */}
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
                {s.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--slate-mid)', fontWeight: 500 }}>
                    <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: 'var(--blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L19 7" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none"/></svg>
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Bottom */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '20px', borderTop: '1px solid rgba(0,0,0,0.06)' }}>
                <span style={{ fontSize: '15px', fontWeight: 700, color: 'var(--blue)' }}>{s.from}</span>
                <a href="#contact" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--blue)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  Get a quote →
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div style={{
          marginTop: '48px', padding: '32px', borderRadius: '16px',
          background: 'var(--slate-dark)', textAlign: 'center', display: 'flex',
          flexDirection: 'column', alignItems: 'center', gap: '16px'
        }}>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '15px' }}>Not sure which service fits your project?</p>
          <a href="#contact" className="btn-primary" style={{ background: 'white', color: 'var(--blue)', boxShadow: 'none' }}>
            Let's talk — it's free →
          </a>
        </div>
      </div>
    </section>
  );
}
