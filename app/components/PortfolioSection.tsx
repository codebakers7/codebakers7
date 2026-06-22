const projects = [
  {
    title: 'FreshCart Grocery',
    type: 'Ecommerce',
    typeColor: '#0891b2',
    desc: 'Full-stack grocery store with real-time inventory, Stripe checkout, and a custom admin dashboard.',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    metrics: { label: 'Revenue in month 1', value: '$24k' },
    bg: 'linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)',
    accent: '#0891b2',
    emoji: '🛒',
  },
  {
    title: 'LaunchPad SaaS',
    type: 'Landing Page',
    typeColor: '#2563eb',
    desc: 'High-converting SaaS landing page with animated feature sections, pricing, and integrated Calendly booking.',
    tags: ['Next.js', 'Tailwind', 'Framer'],
    metrics: { label: 'Trial signups in 30 days', value: '1,200+' },
    bg: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
    accent: '#2563eb',
    emoji: '🚀',
  },
  {
    title: 'Aura Skincare',
    type: 'Ecommerce',
    typeColor: '#7c3aed',
    desc: 'Premium DTC skincare brand store with product bundles, subscription billing, and loyalty points.',
    tags: ['Next.js', 'Stripe', 'Supabase'],
    metrics: { label: 'Avg. order value', value: '$87' },
    bg: 'linear-gradient(135deg, #faf5ff 0%, #ede9fe 100%)',
    accent: '#7c3aed',
    emoji: '✨',
  },
  {
    title: 'DevFlow Agency',
    type: 'Landing Page',
    typeColor: '#059669',
    desc: 'Agency portfolio with animated case studies, team section, contact form, and CMS-powered blog.',
    tags: ['Next.js', 'Tailwind', 'MDX'],
    metrics: { label: 'Increase in leads', value: '3.4x' },
    bg: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
    accent: '#059669',
    emoji: '💼',
  },
];

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>Our Work</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
            Results speak<br />
            <span className="serif" style={{ color: 'var(--blue)' }}>louder than demos.</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto' }}>
            A sample of recent projects — every one shipped on time, on budget.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {projects.map(p => (
            <div key={p.title} className="card" style={{ overflow: 'hidden', background: 'white' }}>
              {/* Preview block */}
              <div style={{ background: p.bg, padding: '32px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '56px', height: '160px' }}>
                {p.emoji}
              </div>

              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: p.typeColor, background: p.typeColor + '15', padding: '3px 10px', borderRadius: '100px' }}>{p.type}</span>
                </div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '8px', letterSpacing: '-0.3px' }}>{p.title}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '16px' }}>{p.desc}</p>

                {/* Metric highlight */}
                <div style={{ background: 'var(--bg-muted)', borderRadius: '10px', padding: '12px 16px', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-faint)', fontWeight: 500 }}>{p.metrics.label}</span>
                  <span style={{ fontSize: '18px', fontWeight: 800, color: p.accent }}>{p.metrics.value}</span>
                </div>

                {/* Tech tags */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)', background: 'var(--bg-muted)', padding: '3px 10px', borderRadius: '6px' }}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <a href="#contact" className="btn-primary">
            Start your project →
          </a>
        </div>
      </div>
    </section>
  );
}
