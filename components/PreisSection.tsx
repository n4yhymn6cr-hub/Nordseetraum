'use client';

import { Check } from 'lucide-react';
import { PRICING_TIERS } from '@/lib/data';

export default function PreisSection() {
  return (
    <section id="preise" style={{
      padding: '80px 0',
      background: `
        linear-gradient(180deg, var(--sand) 0%, #EAD9C0 100%)
      `,
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative circle */}
      <div style={{
        position: 'absolute',
        top: -120,
        right: -120,
        width: 400,
        height: 400,
        borderRadius: '50%',
        background: 'rgba(43,108,176,0.05)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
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
              Für Vermieter
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 700,
            color: 'var(--slate)',
            marginBottom: 14,
          }}>
            Ihre Unterkunft auf nordseetraum
          </h2>
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 17,
            color: 'var(--mist)',
            maxWidth: 500,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Professionelle Fotos, eigene Internetseite und Tausende Besucher –
            alles inklusive. Preise auf Anfrage.
          </p>
        </div>

        {/* Pricing cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          alignItems: 'stretch',
        }}>
          {PRICING_TIERS.map((tier, i) => (
            <div
              key={tier.name}
              className={tier.highlight ? undefined : 'card-lift'}
              style={{
                borderRadius: 20,
                background: tier.highlight ? 'var(--ocean)' : 'white',
                border: tier.highlight ? 'none' : '1px solid rgba(212,184,150,0.3)',
                boxShadow: tier.highlight
                  ? '0 24px 60px rgba(43,108,176,0.35)'
                  : '0 4px 16px rgba(43,108,176,0.06)',
                padding: '32px 28px',
                position: 'relative',
                transform: tier.highlight ? 'scale(1.03)' : 'scale(1)',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
              }}
              onMouseEnter={(e) => {
                if (!tier.highlight) {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(43,108,176,0.15)';
                }
              }}
              onMouseLeave={(e) => {
                if (!tier.highlight) {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 16px rgba(43,108,176,0.06)';
                }
              }}
            >
              {tier.highlight && (
                <div style={{
                  position: 'absolute',
                  top: -14,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--sun)',
                  borderRadius: 100,
                  padding: '4px 16px',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 700,
                  fontSize: 12,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase' as const,
                  color: 'var(--slate)',
                  whiteSpace: 'nowrap',
                }}>
                  ★ Beliebt
                </div>
              )}

              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 44,
                height: 44,
                borderRadius: 12,
                background: tier.highlight ? 'rgba(255,255,255,0.15)' : 'rgba(43,108,176,0.1)',
                marginBottom: 16,
              }}>
                <span style={{ fontSize: 20 }}>
                  {i === 0 ? '🌊' : i === 1 ? '⛵' : '🏡'}
                </span>
              </div>

              <h3 style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 24,
                color: tier.highlight ? 'white' : 'var(--slate)',
                marginBottom: 4,
              }}>
                {tier.name}
              </h3>
              <p style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 14,
                color: tier.highlight ? 'rgba(255,255,255,0.75)' : 'var(--mist)',
                marginBottom: 24,
              }}>
                {tier.tagline}
              </p>

              <div style={{
                borderTop: `1px solid ${tier.highlight ? 'rgba(255,255,255,0.15)' : 'rgba(212,184,150,0.3)'}`,
                paddingTop: 20,
                marginBottom: 24,
              }}>
                {tier.features.map((feat) => (
                  <div key={feat} style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    marginBottom: 11,
                  }}>
                    <div style={{
                      flexShrink: 0,
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: tier.highlight ? 'rgba(255,255,255,0.2)' : 'rgba(43,108,176,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginTop: 1,
                    }}>
                      <Check size={11} color={tier.highlight ? 'white' : 'var(--ocean)'} strokeWidth={3} />
                    </div>
                    <span style={{
                      fontFamily: "'Source Sans 3', sans-serif",
                      fontSize: 14,
                      color: tier.highlight ? 'rgba(255,255,255,0.9)' : 'var(--slate)',
                      lineHeight: 1.4,
                    }}>
                      {feat}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#buchung"
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '12px',
                  borderRadius: 10,
                  background: tier.highlight ? 'white' : 'var(--ocean)',
                  color: tier.highlight ? 'var(--ocean)' : 'white',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  textDecoration: 'none',
                  transition: 'background 0.2s ease, transform 0.15s ease',
                  boxShadow: tier.highlight ? 'none' : '0 4px 14px rgba(43,108,176,0.3)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p style={{
          textAlign: 'center',
          marginTop: 32,
          fontFamily: "'Source Sans 3', sans-serif",
          fontSize: 14,
          color: 'var(--mist)',
        }}>
          Telefon: <strong style={{ color: 'var(--ocean)' }}>(0 49 71) 92 69 20</strong> ·
          E-Mail: <a href="mailto:info@nordseetraum.de" style={{ color: 'var(--ocean)', textDecoration: 'none' }}>info@nordseetraum.de</a>
        </p>
      </div>
    </section>
  );
}
