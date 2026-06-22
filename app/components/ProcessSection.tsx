const steps = [
  {
    number: '01',
    title: 'Discovery Call',
    desc: 'We spend 30 minutes understanding your goals, audience, and what success looks like for you. No pressure, no pitch.',
    icon: '🎯',
    duration: '30 min',
  },
  {
    number: '02',
    title: 'Proposal & Scope',
    desc: 'You get a clear breakdown — pages, features, timeline, and a fixed price. No surprise invoices halfway through.',
    icon: '📋',
    duration: '1–2 days',
  },
  {
    number: '03',
    title: 'Design & Build',
    desc: 'We build in sprints and share progress every 2–3 days. You can give feedback live in the browser via a staging link.',
    icon: '⚡',
    duration: '7–21 days',
  },
  {
    number: '04',
    title: 'Launch & Handoff',
    desc: 'We deploy to your domain, hand over all source code and credentials, and give you a 30-day support window.',
    icon: '🚀',
    duration: '1 day',
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>How It Works</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
            Simple, transparent,<br />
            <span className="serif" style={{ color: 'var(--blue)' }}>no surprises.</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '480px', margin: '0 auto' }}>
            From first message to live site — here's exactly what to expect.
          </p>
        </div>

        {/* Steps */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '0', position: 'relative' }}>
          {/* Connector line — desktop only */}
          <div style={{
            position: 'absolute', top: '40px', left: '12.5%', right: '12.5%',
            height: '2px', background: 'linear-gradient(90deg, var(--blue-mid), var(--blue), var(--blue-mid))',
            zIndex: 0
          }} className="process-line" />

          {steps.map((step, i) => (
            <div key={step.number} style={{ padding: '0 16px', position: 'relative', zIndex: 1 }}>
              {/* Icon circle */}
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 24px',
                background: i === 2 ? 'var(--blue)' : 'white',
                border: `2px solid ${i === 2 ? 'var(--blue)' : 'var(--border)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '28px', boxShadow: i === 2 ? '0 0 0 8px var(--blue-pale)' : '0 4px 16px rgba(0,0,0,0.08)',
                position: 'relative'
              }}>
                {step.icon}
                {/* Step number badge */}
                <div style={{
                  position: 'absolute', top: '-4px', right: '-4px',
                  width: '24px', height: '24px', borderRadius: '50%',
                  background: i === 2 ? 'white' : 'var(--blue)',
                  color: i === 2 ? 'var(--blue)' : 'white',
                  fontSize: '11px', fontWeight: 800,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  border: '2px solid white'
                }}>{step.number.replace('0', '')}</div>
              </div>

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text-faint)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '6px' }}>{step.duration}</div>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text)', marginBottom: '10px', letterSpacing: '-0.3px' }}>{step.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: 'center', marginTop: '64px' }}>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Average time from kickoff to live site: <strong style={{ color: 'var(--text)' }}>14 days.</strong>
          </p>
          <a href="#contact" className="btn-primary">Book a free discovery call →</a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .process-line { display: none; } }
      `}</style>
    </section>
  );
}
