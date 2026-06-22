'use client';
import { useState } from 'react';

const faqs = [
  {
    q: 'How long does a typical project take?',
    a: 'Landing pages take 5–10 days. Ecommerce stores with Supabase and Stripe typically take 14–21 days. We give you a fixed timeline in your proposal and stick to it.',
  },
  {
    q: 'Do I own the code when the project is done?',
    a: 'Yes — 100%. You get the full GitHub repo, all credentials, and every asset. No lock-in, no monthly fees unless you choose the retainer.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'Your brand colors, logo, and copy (we can help with copy too). For ecommerce, a product list and images. That\'s it — we handle the rest.',
  },
  {
    q: 'Can you redesign my existing site instead of building from scratch?',
    a: 'Absolutely. Send us your current site link and we\'ll audit it, identify the biggest conversion blockers, and rebuild what needs rebuilding.',
  },
  {
    q: 'Do you work with non-technical founders?',
    a: 'That\'s most of our clients. We explain everything in plain language, give you a live staging link to click through, and only ask for one round of feedback per sprint.',
  },
  {
    q: 'What if I need changes after launch?',
    a: 'Every project includes a 14–30 day support window depending on your plan. After that, the retainer plan covers ongoing updates at a flat monthly rate.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{
      border: '1px solid var(--border)', borderRadius: '12px',
      overflow: 'hidden', background: 'white',
      transition: 'border-color 0.2s',
      ...(open ? { borderColor: 'var(--blue-light)' } : {})
    }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', padding: '20px 24px', background: 'none',
        border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px'
      }}>
        <span style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text)', lineHeight: 1.4 }}>{q}</span>
        <div style={{
          width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
          background: open ? 'var(--blue)' : 'var(--bg-muted)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.2s'
        }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{ transition: 'transform 0.3s', transform: open ? 'rotate(180deg)' : 'rotate(0deg)' }}>
            <path d="M6 9l6 6 6-6" stroke={open ? 'white' : 'var(--text-muted)'} strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
        </div>
      </button>
      {open && (
        <div style={{ padding: '0 24px 20px', fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.75 }}>
          {a}
        </div>
      )}
    </div>
  );
}

export default function FAQSection() {
  return (
    <section id="faq" className="section" style={{ background: 'var(--bg-subtle)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '60px' }}>
          <div style={{ textAlign: 'center' }}>
            <span className="tag" style={{ marginBottom: '16px', display: 'inline-flex' }}>FAQ</span>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '16px', lineHeight: 1.1 }}>
              Questions we get<br />
              <span className="serif" style={{ color: 'var(--blue)' }}>every week.</span>
            </h2>
            <p style={{ fontSize: '18px', color: 'var(--text-muted)', maxWidth: '440px', margin: '0 auto' }}>
              Still have questions? Just <a href="#contact" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>send us a message</a>.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '720px', margin: '0 auto', width: '100%' }}>
            {faqs.map(faq => <FAQItem key={faq.q} {...faq} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
