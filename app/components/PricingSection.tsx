const plans = [
  {
    name: 'Starter',
    price: '$499',
    period: 'one-time',
    desc: 'Perfect for a single campaign or product launch.',
    highlight: false,
    features: [
      'Single landing page',
      'Mobile-first responsive',
      'Contact / lead form',
      'Google Analytics setup',
      'Basic SEO metadata',
      '14-day support',
    ],
    cta: 'Get started',
    ctaStyle: 'ghost',
  },
  {
    name: 'Growth',
    price: '$1,200',
    period: 'one-time',
    desc: 'Full ecommerce store or multi-page marketing site.',
    highlight: true,
    badge: 'Most Popular',
    features: [
      'Up to 8 pages',
      'Supabase backend + auth',
      'Stripe payments',
      'Admin dashboard',
      'CMS-ready blog',
      'Performance audit',
      '30-day support',
    ],
    cta: 'Start your project',
    ctaStyle: 'primary',
  },
  {
    name: 'Retainer',
    price: '$299',
    period: 'per month',
    desc: 'Ongoing updates, fixes, and monthly improvements.',
    highlight: false,
    features: [
      'Monthly audit & report',
      'Up to 8h development',
      'Priority response',
      'Core Web Vitals tracking',
      'Security updates',
      'Cancel anytime',
    ],
    cta: 'Book a call',
    ctaStyle: 'ghost',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>Pricing</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
            Clear prices.<br />
            <span className="serif" style={{ color: 'var(--blue)' }}>No surprises.</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto' }}>
            Fixed-price projects. You know the cost before we write a single line of code.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {plans.map(plan => (
            <div key={plan.name} style={{
              background: plan.highlight ? 'var(--slate-dark)' : 'white',
              border: plan.highlight ? 'none' : '1px solid var(--border)',
              borderRadius: '20px', padding: '36px 32px',
              position: 'relative', overflow: 'hidden',
              transform: plan.highlight ? 'scale(1.03)' : 'scale(1)',
              boxShadow: plan.highlight ? '0 24px 64px rgba(0,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.04)',
            }}>
              {plan.badge && (
                <div style={{
                  position: 'absolute', top: '20px', right: '20px',
                  background: 'var(--blue)', color: 'white',
                  fontSize: '11px', fontWeight: 700, padding: '4px 12px',
                  borderRadius: '100px', letterSpacing: '0.06em', textTransform: 'uppercase'
                }}>{plan.badge}</div>
              )}

              <div style={{ marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', fontWeight: 700, color: plan.highlight ? 'rgba(255,255,255,0.5)' : 'var(--text-faint)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{plan.name}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginBottom: '8px' }}>
                <span style={{ fontSize: '48px', fontWeight: 800, letterSpacing: '-2px', color: plan.highlight ? 'white' : 'var(--text)' }}>{plan.price}</span>
                <span style={{ fontSize: '14px', color: plan.highlight ? 'rgba(255,255,255,0.4)' : 'var(--text-faint)' }}>{plan.period}</span>
              </div>

              <p style={{ fontSize: '14px', color: plan.highlight ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', marginBottom: '28px', lineHeight: 1.6 }}>{plan.desc}</p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '32px' }}>
                {plan.features.map(f => (
                  <li key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', color: plan.highlight ? 'rgba(255,255,255,0.8)' : 'var(--slate-mid)' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" fill={plan.highlight ? 'rgba(255,255,255,0.15)' : 'var(--blue-pale)'} />
                      <path d="M7 12l3 3 7-7" stroke={plan.highlight ? 'white' : 'var(--blue)'} strokeWidth="2" strokeLinecap="round" fill="none"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a href="#contact" style={{
                display: 'block', textAlign: 'center', textDecoration: 'none',
                padding: '14px', borderRadius: '10px', fontWeight: 700, fontSize: '15px',
                transition: 'all 0.2s',
                ...(plan.highlight
                  ? { background: 'var(--blue)', color: 'white', boxShadow: '0 4px 14px rgba(37,99,235,0.4)' }
                  : { background: 'transparent', color: 'var(--text)', border: '1.5px solid var(--border-strong)' }
                )
              }}>
                {plan.cta} →
              </a>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: 'var(--text-faint)' }}>
          Need something custom? <a href="#contact" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>Let's build a bespoke quote →</a>
        </p>
      </div>
    </section>
  );
}
