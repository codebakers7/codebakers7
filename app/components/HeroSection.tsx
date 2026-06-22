export default function HeroSection() {
  return (
    <section style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      padding: '120px 24px 80px', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(160deg, #ffffff 0%, #f8fafc 50%, #eff6ff 100%)',
    }}>
      {/* Background grid pattern */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: '48px 48px', opacity: 0.4,
        maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)',
      }} />

      {/* Blue glow orb */}
      <div style={{
        position: 'absolute', top: '10%', right: '-5%', width: '600px', height: '600px',
        borderRadius: '50%', zIndex: 0,
        background: 'radial-gradient(circle, rgba(37,99,235,0.08) 0%, transparent 70%)',
      }} />
      <div style={{
        position: 'absolute', bottom: '0%', left: '-10%', width: '500px', height: '500px',
        borderRadius: '50%', zIndex: 0,
        background: 'radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>

        {/* Badge */}
        <div className="animate-fade-up" style={{ marginBottom: '28px' }}>
          <span className="tag">
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--blue)', display: 'inline-block' }} />
            Available for new projects
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-up delay-1" style={{
          fontSize: 'clamp(40px, 7vw, 76px)', fontWeight: 800,
          lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '24px',
          color: 'var(--text)'
        }}>
          We bake websites that<br />
          <span className="serif shimmer-text" style={{ fontSize: '1.05em', letterSpacing: '-1px' }}>
            actually convert.
          </span>
        </h1>

        {/* Subtext */}
        <p className="animate-fade-up delay-2" style={{
          fontSize: 'clamp(16px, 2.5vw, 20px)', color: 'var(--text-muted)',
          maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.7, fontWeight: 400
        }}>
          Landing pages and ecommerce stores built with Next.js, Tailwind & Supabase.
          Fast, beautiful, and engineered to turn visitors into paying customers.
        </p>

        {/* CTAs */}
        <div className="animate-fade-up delay-3" style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '64px' }}>
          <a href="#contact" className="btn-primary" style={{ fontSize: '16px', padding: '16px 32px' }}>
            Start a Project →
          </a>
          <a href="#portfolio" className="btn-ghost" style={{ fontSize: '16px', padding: '16px 32px' }}>
            View Our Work
          </a>
        </div>

        {/* Social proof numbers */}
        <div className="animate-fade-up delay-4" style={{
          display: 'flex', gap: '0', justifyContent: 'center', flexWrap: 'wrap',
          background: 'white', border: '1px solid var(--border)', borderRadius: '16px',
          maxWidth: '640px', margin: '0 auto', overflow: 'hidden',
          boxShadow: '0 4px 24px rgba(0,0,0,0.06)'
        }}>
          {[
            { number: '40+', label: 'Projects Delivered' },
            { number: '98%', label: 'Client Satisfaction' },
            { number: '3x', label: 'Avg. Conversion Lift' },
          ].map((stat, i) => (
            <div key={stat.label} style={{
              flex: '1 1 160px', padding: '24px 20px', textAlign: 'center',
              borderRight: i < 2 ? '1px solid var(--border)' : 'none',
            }}>
              <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--blue)', letterSpacing: '-1px' }}>{stat.number}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-faint)', fontWeight: 500, marginTop: '2px' }}>{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Floating card — live project preview feel */}
        <div className="animate-fade-up delay-5 float" style={{
          marginTop: '60px',
          background: 'white', border: '1px solid var(--border)', borderRadius: '16px',
          padding: '20px 24px', maxWidth: '480px', margin: '60px auto 0',
          boxShadow: '0 20px 60px rgba(0,0,0,0.08)', display: 'flex', alignItems: 'center', gap: '16px',
          textAlign: 'left'
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px', flexShrink: 0,
            background: 'linear-gradient(135deg, #2563eb, #60a5fa)',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)' }}>New ecommerce store launched</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>Next.js + Stripe + Supabase · Live in 14 days</div>
          </div>
          <div style={{
            marginLeft: 'auto', padding: '4px 10px', borderRadius: '100px',
            background: '#dcfce7', color: '#16a34a', fontSize: '12px', fontWeight: 600, flexShrink: 0
          }}>● Live</div>
        </div>

      </div>
    </section>
  );
}
