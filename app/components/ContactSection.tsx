'use client';
import { useState } from 'react';
import { submitContact } from '../actions/contact';

const projectTypes = ['Landing Page', 'Ecommerce Store', 'Redesign', 'Maintenance', 'Other'];
const budgets = ['Under $500', '$500 – $1,200', '$1,200 – $3,000', '$3,000+', 'Not sure yet'];

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', projectType: '', budget: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const set = (key: string, val: string) => setForm(prev => ({ ...prev, [key]: val }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    const result = await submitContact(form);
    if (result.success) {
      setStatus('success');
      setForm({ name: '', email: '', projectType: '', budget: '', message: '' });
    } else {
      setStatus('error');
      setErrorMsg(result.error ?? 'Something went wrong. Please try again.');
    }
  }

  const inputStyle = {
    width: '100%', padding: '13px 16px',
    border: '1.5px solid var(--border)', borderRadius: '10px',
    fontSize: '15px', color: 'var(--text)', background: 'white',
    outline: 'none', transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  };

  const labelStyle = { fontSize: '13px', fontWeight: 600, color: 'var(--slate-mid)', marginBottom: '6px', display: 'block' };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '64px', alignItems: 'start' }}>

          {/* Left — copy */}
          <div style={{ paddingTop: '8px' }}>
            <span className="tag" style={{ marginBottom: '20px', display: 'inline-flex' }}>Get in Touch</span>
            <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: 800, letterSpacing: '-1.5px', color: 'var(--text)', marginBottom: '20px', lineHeight: 1.1 }}>
              Let's bake<br />
              <span className="serif" style={{ color: 'var(--blue)' }}>something great.</span>
            </h2>
            <p style={{ fontSize: '16px', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '40px' }}>
              Tell us about your project. We respond to every message within 24 hours — usually much faster.
            </p>

            {/* Trust signals */}
            {[
              { icon: '⚡', label: 'Fast turnaround', desc: 'Most projects live in 7–21 days' },
              { icon: '🔒', label: 'Fixed pricing', desc: 'No surprise invoices, ever' },
              { icon: '📦', label: 'You own everything', desc: 'Full code handoff, no lock-in' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', gap: '16px', marginBottom: '20px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'var(--blue-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>
                  {item.icon}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text)', marginBottom: '2px' }}>{item.label}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.desc}</div>
                </div>
              </div>
            ))}

            {/* Availability badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '12px 16px', marginTop: '8px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#16a34a', display: 'inline-block', boxShadow: '0 0 0 3px #dcfce7' }} />
              <span style={{ fontSize: '13px', fontWeight: 600, color: '#15803d' }}>Available for projects starting this month</span>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {status === 'success' ? (
              <div style={{ background: '#f0fdf4', border: '1.5px solid #86efac', borderRadius: '16px', padding: '48px 32px', textAlign: 'center' }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>🎉</div>
                <h3 style={{ fontSize: '22px', fontWeight: 800, color: '#15803d', marginBottom: '10px' }}>Message received!</h3>
                <p style={{ fontSize: '15px', color: '#16a34a', lineHeight: 1.6 }}>
                  We'll get back to you within 24 hours. Check your inbox for a confirmation.
                </p>
                <button onClick={() => setStatus('idle')} style={{ marginTop: '24px', padding: '10px 24px', background: '#16a34a', color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '20px', padding: '36px', boxShadow: '0 8px 40px rgba(0,0,0,0.06)' }}>

                {/* Name + Email row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
                  <div>
                    <label style={labelStyle}>Name <span style={{ color: '#ef4444' }}>*</span></label>
                    <input style={inputStyle} placeholder="Alex Johnson" value={form.name} onChange={e => set('name', e.target.value)} required
                      onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
                  </div>
                  <div>
                    <label style={labelStyle}>Email <span style={{ color: '#ef4444' }}>*</span></label>
                    <input style={inputStyle} type="email" placeholder="alex@company.com" value={form.email} onChange={e => set('email', e.target.value)} required
                      onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                      onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
                  </div>
                </div>

                {/* Project type */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={labelStyle}>Project Type</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {projectTypes.map(type => (
                      <button key={type} type="button" onClick={() => set('projectType', type)} style={{
                        padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 500, cursor: 'pointer',
                        border: form.projectType === type ? '1.5px solid var(--blue)' : '1.5px solid var(--border)',
                        background: form.projectType === type ? 'var(--blue-pale)' : 'white',
                        color: form.projectType === type ? 'var(--blue)' : 'var(--text-muted)',
                        transition: 'all 0.15s',
                      }}>{type}</button>
                    ))}
                  </div>
                </div>

                {/* Budget */}
                <div style={{ marginBottom: '20px' }}>
                  <label style={labelStyle}>Budget Range</label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {budgets.map(b => (
                      <button key={b} type="button" onClick={() => set('budget', b)} style={{
                        padding: '8px 16px', borderRadius: '8px', fontSize: '13px', fontWeight: 500, cursor: 'pointer',
                        border: form.budget === b ? '1.5px solid var(--blue)' : '1.5px solid var(--border)',
                        background: form.budget === b ? 'var(--blue-pale)' : 'white',
                        color: form.budget === b ? 'var(--blue)' : 'var(--text-muted)',
                        transition: 'all 0.15s',
                      }}>{b}</button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div style={{ marginBottom: '24px' }}>
                  <label style={labelStyle}>Message <span style={{ color: '#ef4444' }}>*</span></label>
                  <textarea style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' as const }}
                    placeholder="Tell us about your project — what you're building, your timeline, any specific requirements..."
                    value={form.message} onChange={e => set('message', e.target.value)} required
                    onFocus={e => (e.target.style.borderColor = 'var(--blue)')}
                    onBlur={e => (e.target.style.borderColor = 'var(--border)')} />
                </div>

                {errorMsg && (
                  <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', fontSize: '13px', color: '#dc2626' }}>
                    {errorMsg}
                  </div>
                )}

                <button type="submit" disabled={status === 'loading'} className="btn-primary" style={{
                  width: '100%', justifyContent: 'center', padding: '16px',
                  fontSize: '16px', opacity: status === 'loading' ? 0.7 : 1,
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer'
                }}>
                  {status === 'loading' ? 'Sending…' : 'Send Message →'}
                </button>
                <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--text-faint)', marginTop: '12px' }}>
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
