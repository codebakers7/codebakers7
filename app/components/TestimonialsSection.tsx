const testimonials = [
  {
    quote: "CodeBakers7 delivered our ecommerce store in under 3 weeks. The checkout is buttery smooth and our conversion rate jumped immediately after launch.",
    name: "Sara M.",
    role: "Founder, Aura Skincare",
    avatar: "SM",
    avatarBg: "#7c3aed",
    stars: 5,
  },
  {
    quote: "I've hired a lot of developers. These guys are different — they ask the right questions up front, communicate daily, and the code they hand off is actually clean.",
    name: "James K.",
    role: "CEO, LaunchPad SaaS",
    avatar: "JK",
    avatarBg: "#2563eb",
    stars: 5,
  },
  {
    quote: "Our landing page went from a 1.8% to a 5.2% conversion rate after the rebuild. The investment paid for itself in the first week.",
    name: "Priya R.",
    role: "Marketing Lead, DevFlow",
    avatar: "PR",
    avatarBg: "#059669",
    stars: 5,
  },
  {
    quote: "Transparent pricing, zero scope creep, delivered early. Exactly what a small business needs — no agency fluff, just results.",
    name: "Ahmed T.",
    role: "Owner, FreshCart",
    avatar: "AT",
    avatarBg: "#0891b2",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px', marginBottom: '16px' }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>Testimonials</span>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
            Don't take our word<br />
            <span className="serif" style={{ color: 'var(--blue)' }}>for it.</span>
          </h2>
          <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto' }}>
            Real clients, real results. Here's what they said after launch.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {testimonials.map((t, i) => (
            <div key={t.name} className="card" style={{
              padding: '28px',
              background: i === 1 ? 'var(--slate-dark)' : 'white',
              border: i === 1 ? 'none' : '1px solid var(--border)',
            }}>
              <Stars count={t.stars} />
              <p style={{
                fontSize: '15px', lineHeight: 1.75, marginBottom: '24px',
                color: i === 1 ? 'rgba(255,255,255,0.85)' : 'var(--text-muted)',
                fontStyle: 'italic'
              }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '40px', height: '40px', borderRadius: '50%',
                  background: t.avatarBg, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: '13px', fontWeight: 700,
                  color: 'white', flexShrink: 0
                }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: i === 1 ? 'white' : 'var(--text)' }}>{t.name}</div>
                  <div style={{ fontSize: '12px', color: i === 1 ? 'rgba(255,255,255,0.5)' : 'var(--text-faint)', marginTop: '1px' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
