const clients = [
  { name: 'Shopify', icon: '🛍' },
  { name: 'Stripe', icon: '💳' },
  { name: 'Vercel', icon: '▲' },
  { name: 'Supabase', icon: '⚡' },
  { name: 'Figma', icon: '◈' },
  { name: 'Notion', icon: '◻' },
];

export default function LogoBar() {
  return (
    <section style={{
      padding: '32px 24px',
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--bg-subtle)',
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-faint)', marginBottom: '24px' }}>
          Technologies & platforms we master
        </p>
        <div style={{ display: 'flex', gap: '40px', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
          {clients.map(c => (
            <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-faint)', fontSize: '14px', fontWeight: 600, transition: 'color 0.2s' }}>
              <span style={{ fontSize: '18px' }}>{c.icon}</span>
              {c.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
