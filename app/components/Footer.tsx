const navLinks = {
  Services: ['Landing Pages', 'Ecommerce Stores', 'Maintenance', 'Custom Projects'],
  Company: ['About', 'Portfolio', 'Process', 'Pricing'],
  Contact: ['Start a Project', 'Book a Call', 'FAQ', 'hello@codebakers7.com'],
};

export default function Footer() {
  return (
    <footer style={{ background: 'var(--slate-dark)', color: 'white' }}>
      {/* CTA Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1d4ed8 0%, #2563eb 50%, #3b82f6 100%)',
        padding: '64px 24px', textAlign: 'center'
      }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '16px', lineHeight: 1.1 }}>
            Ready to build something<br />
            <span className="serif" style={{ fontStyle: 'italic' }}>that actually works?</span>
          </h2>
          <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.75)', marginBottom: '32px', maxWidth: '440px', margin: '0 auto 32px' }}>
            Join 40+ founders and teams who chose CodeBakers7 for their critical web projects.
          </p>
          <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#contact" style={{
              padding: '15px 32px', background: 'white', color: 'var(--blue)',
              borderRadius: '10px', fontWeight: 700, fontSize: '15px', textDecoration: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.15)', display: 'inline-flex', alignItems: 'center', gap: '8px'
            }}>
              Start a Project →
            </a>
            <a href="#portfolio" style={{
              padding: '15px 32px', background: 'rgba(255,255,255,0.15)', color: 'white',
              borderRadius: '10px', fontWeight: 600, fontSize: '15px', textDecoration: 'none',
              border: '1.5px solid rgba(255,255,255,0.3)', display: 'inline-flex', alignItems: 'center', gap: '8px',
              backdropFilter: 'blur(8px)'
            }}>
              View Portfolio
            </a>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div style={{ padding: '56px 24px 32px' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '48px' }}>

            {/* Brand column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                <div style={{
                  width: '36px', height: '36px', background: 'linear-gradient(135deg, #2563eb, #3b82f6)',
                  borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <span style={{ color: 'white', fontSize: '15px', fontWeight: 800 }}>CB</span>
                </div>
                <span style={{ fontWeight: 800, fontSize: '17px' }}>
                  CodeBakers<span style={{ color: '#60a5fa' }}>7</span>
                </span>
              </div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '220px' }}>
                Landing pages and ecommerce stores that convert. Built with Next.js, Tailwind & Supabase.
              </p>
              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                {[
                  { label: 'X', href: '#' },
                  { label: 'in', href: '#' },
                  { label: 'gh', href: '#' },
                ].map(s => (
                  <a key={s.label} href={s.href} style={{
                    width: '34px', height: '34px', borderRadius: '8px',
                    background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '12px', fontWeight: 700, textDecoration: 'none',
                    transition: 'background 0.15s'
                  }}>{s.label}</a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(navLinks).map(([title, links]) => (
              <div key={title}>
                <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginBottom: '16px' }}>{title}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {links.map(link => (
                    <a key={link} href={link.includes('@') ? `mailto:${link}` : '#'} style={{
                      fontSize: '13px', color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
                      transition: 'color 0.15s', fontWeight: 500
                    }}>{link}</a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>
              © 2025 CodeBakers7. All rights reserved.
            </p>
            <div style={{ display: 'flex', gap: '20px' }}>
              {['Privacy Policy', 'Terms of Service'].map(item => (
                <a key={item} href="#" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>{item}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
