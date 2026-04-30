'use client';

import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { LOCATIONS, ACCOMMODATION_TYPES } from '@/lib/data';

export default function BuchungsSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    vorname: '',
    nachname: '',
    email: '',
    telefon: '',
    anreise: '',
    abreise: '',
    personen: '2',
    ort: 'in allen Orten',
    typ: 'Alle Unterkunftsarten',
    nachricht: '',
  });

  const update = (field: string, value: string) =>
    setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: '100%',
    padding: '11px 14px',
    border: '1.5px solid rgba(212,184,150,0.5)',
    borderRadius: 8,
    background: 'white',
    fontFamily: "'Source Sans 3', sans-serif",
    fontSize: 15,
    color: 'var(--slate)',
    outline: 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  } as React.CSSProperties;

  const labelStyle = {
    display: 'block',
    fontFamily: "'Source Sans 3', sans-serif",
    fontWeight: 600,
    fontSize: 13,
    color: 'var(--slate)',
    marginBottom: 6,
  } as React.CSSProperties;

  const focusHandlers = {
    onFocus: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = 'var(--ocean)';
      e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.1)';
    },
    onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      e.target.style.borderColor = 'rgba(212,184,150,0.5)';
      e.target.style.boxShadow = 'none';
    },
  };

  return (
    <section id="buchung" style={{ padding: '80px 0', background: 'var(--sand)' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(43,108,176,0.1)',
            borderRadius: 100,
            padding: '4px 14px',
            marginBottom: 14,
          }}>
            <span style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontWeight: 600,
              fontSize: 12,
              letterSpacing: '0.7px',
              textTransform: 'uppercase' as const,
              color: 'var(--ocean)',
            }}>
              Buchungsanfrage
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 700,
            color: 'var(--slate)',
            marginBottom: 14,
          }}>
            Ihr Traumurlaub beginnt hier
          </h2>
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 17,
            color: 'var(--mist)',
            maxWidth: 480,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Schreiben Sie uns – wir helfen Ihnen, die perfekte Unterkunft
            an der Nordsee zu finden.
          </p>
        </div>

        {submitted ? (
          <div style={{
            background: 'white',
            borderRadius: 20,
            padding: '60px 40px',
            textAlign: 'center',
            border: '1px solid rgba(72,133,106,0.2)',
            boxShadow: '0 8px 30px rgba(72,133,106,0.08)',
          }}>
            <CheckCircle size={56} color="#48856A" style={{ margin: '0 auto 20px' }} />
            <h3 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 28,
              fontWeight: 700,
              color: 'var(--slate)',
              marginBottom: 12,
            }}>
              Anfrage erhalten!
            </h3>
            <p style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: 16,
              color: 'var(--mist)',
              lineHeight: 1.6,
              maxWidth: 400,
              margin: '0 auto 24px',
            }}>
              Vielen Dank, {form.vorname}! Wir melden uns so schnell wie möglich bei Ihnen.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              style={{
                padding: '10px 24px',
                background: 'var(--ocean)',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                cursor: 'pointer',
              }}
            >
              Neue Anfrage stellen
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              background: 'white',
              borderRadius: 20,
              padding: '44px 48px',
              border: '1px solid rgba(212,184,150,0.3)',
              boxShadow: '0 8px 30px rgba(43,108,176,0.06)',
            }}
          >
            {/* Row 1: Name */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Vorname <span style={{ color: 'var(--warmth)' }}>*</span></label>
                <input
                  type="text"
                  required
                  value={form.vorname}
                  onChange={e => update('vorname', e.target.value)}
                  placeholder="Maria"
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
              <div>
                <label style={labelStyle}>Nachname <span style={{ color: 'var(--warmth)' }}>*</span></label>
                <input
                  type="text"
                  required
                  value={form.nachname}
                  onChange={e => update('nachname', e.target.value)}
                  placeholder="Müller"
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
            </div>

            {/* Row 2: Contact */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>E-Mail <span style={{ color: 'var(--warmth)' }}>*</span></label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={e => update('email', e.target.value)}
                  placeholder="maria.mueller@email.de"
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
              <div>
                <label style={labelStyle}>Telefon <span style={{ color: 'var(--warmth)' }}>*</span></label>
                <input
                  type="tel"
                  required
                  value={form.telefon}
                  onChange={e => update('telefon', e.target.value)}
                  placeholder="+49 123 456789"
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
            </div>

            {/* Row 3: Dates + Persons */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Anreise</label>
                <input
                  type="date"
                  value={form.anreise}
                  onChange={e => update('anreise', e.target.value)}
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
              <div>
                <label style={labelStyle}>Abreise</label>
                <input
                  type="date"
                  value={form.abreise}
                  onChange={e => update('abreise', e.target.value)}
                  style={inputStyle}
                  {...focusHandlers}
                />
              </div>
              <div>
                <label style={labelStyle}>Personen</label>
                <select
                  value={form.personen}
                  onChange={e => update('personen', e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  {...focusHandlers}
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'Personen'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Row 4: Location + Type */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
              <div>
                <label style={labelStyle}>Wunschort</label>
                <select
                  value={form.ort}
                  onChange={e => update('ort', e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  {...focusHandlers}
                >
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={labelStyle}>Unterkunftsart</label>
                <select
                  value={form.typ}
                  onChange={e => update('typ', e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  {...focusHandlers}
                >
                  {ACCOMMODATION_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message */}
            <div style={{ marginBottom: 28 }}>
              <label style={labelStyle}>Ihre Nachricht</label>
              <textarea
                value={form.nachricht}
                onChange={e => update('nachricht', e.target.value)}
                placeholder="Teilen Sie uns besondere Wünsche mit – z.B. Haustier, Rollstuhl, Anzahl der Kinder..."
                rows={4}
                style={{
                  ...inputStyle,
                  resize: 'vertical',
                  minHeight: 100,
                } as React.CSSProperties}
                {...focusHandlers}
              />
            </div>

            {/* Submit */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
              <p style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 13,
                color: 'var(--mist)',
                flex: 1,
              }}>
                <span style={{ color: 'var(--warmth)' }}>*</span> Pflichtfelder · Ihre Daten werden verschlüsselt übertragen.
              </p>
              <button
                type="submit"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '13px 32px',
                  background: 'var(--ocean)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 700,
                  fontSize: 16,
                  cursor: 'pointer',
                  transition: 'background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease',
                  boxShadow: '0 4px 16px rgba(43,108,176,0.35)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'var(--ocean-dark)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 24px rgba(43,108,176,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'var(--ocean)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(43,108,176,0.35)';
                }}
              >
                <Send size={18} />
                Anfrage absenden
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
