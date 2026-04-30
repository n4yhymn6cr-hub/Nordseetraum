'use client';

import { Building2, House, Hotel, Tractor } from 'lucide-react';

const TYPES = [
  {
    icon: Building2,
    title: 'Ferienwohnungen',
    desc: 'Komfortable Wohnungen mit allem was Sie brauchen – von gemütlich bis luxuriös.',
    count: '200+ Angebote',
    color: '#D4EBF7',
    iconColor: '#2B6CB0',
    href: '#',
  },
  {
    icon: House,
    title: 'Ferienhäuser',
    desc: 'Freistehende Häuser für Familien und Gruppen – mit eigenem Garten und Terrasse.',
    count: '150+ Angebote',
    color: '#D9EDD4',
    iconColor: '#48856A',
    href: '#',
  },
  {
    icon: Hotel,
    title: 'Hotels & Pensionen',
    desc: 'Persönlicher Service und tägliches Frühstück in familiären Hotels und Pensionen.',
    count: '80+ Angebote',
    color: '#F7EDD4',
    iconColor: '#C67B5C',
    href: '#',
  },
  {
    icon: Tractor,
    title: 'Bauernhöfe',
    desc: 'Urlaub auf dem Bauernhof – erleben Sie das echte Nordsee-Landleben.',
    count: '40+ Angebote',
    color: '#EDD4F7',
    iconColor: '#7B5CC6',
    href: '#',
  },
];

export default function UnterkunftsartenSection() {
  return (
    <section id="unterkunfte" style={{ padding: '80px 0', background: 'var(--sand)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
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
              Für jeden Geschmack
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 700,
            color: 'var(--slate)',
            marginBottom: 14,
            lineHeight: 1.2,
          }}>
            Unterkunftsarten
          </h2>
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 17,
            color: 'var(--mist)',
            maxWidth: 480,
            margin: '0 auto',
            lineHeight: 1.6,
          }}>
            Ob romantisch zu zweit, als Familie mit Kindern oder als große Gruppe –
            wir haben die perfekte Unterkunft für Sie.
          </p>
        </div>

        {/* Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 24,
        }}>
          {TYPES.map((type) => {
            const Icon = type.icon;
            return (
              <a
                key={type.title}
                href={type.href}
                className="card-lift"
                style={{
                  display: 'block',
                  background: 'white',
                  borderRadius: 16,
                  padding: 28,
                  textDecoration: 'none',
                  border: '1px solid rgba(212,184,150,0.3)',
                  boxShadow: '0 4px 16px rgba(43,108,176,0.06)',
                }}
              >
                {/* Icon */}
                <div style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  background: type.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 18,
                }}>
                  <Icon size={26} color={type.iconColor} strokeWidth={1.8} />
                </div>

                <h3 style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 600,
                  fontSize: 20,
                  color: 'var(--slate)',
                  marginBottom: 8,
                }}>
                  {type.title}
                </h3>

                <p style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 14,
                  color: 'var(--mist)',
                  lineHeight: 1.6,
                  marginBottom: 16,
                }}>
                  {type.desc}
                </p>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}>
                  <span style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: type.iconColor,
                  }}>
                    {type.count}
                  </span>
                  <span style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 13,
                    color: 'var(--ocean)',
                    fontWeight: 500,
                  }}>
                    Alle ansehen →
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
