'use client';

import { Waves, Phone, Mail, MapPin } from 'lucide-react';

const GAESTE_LINKS = [
  { label: 'Ferienunterkunft finden', href: '#' },
  { label: 'Geografische Auswahl (Karte)', href: '#' },
  { label: 'Tiere mitbringen möglich', href: '#' },
  { label: 'Reiten möglich', href: '#' },
  { label: 'Unterkünfte für Behinderte', href: '#' },
  { label: 'Unterkünfte für Nichtraucher', href: '#' },
  { label: 'Hotels und Pensionen', href: '#' },
  { label: 'Ferienhäuser', href: '#' },
  { label: 'Ferienwohnungen', href: '#' },
  { label: 'Bauernhöfe', href: '#' },
  { label: 'Reiseversicherung', href: '#' },
];

const VERMIETER_LINKS = [
  { label: 'Leistungen & Konditionen', href: '#preise' },
  { label: 'Preise für die Teilnahme', href: '#preise' },
  { label: 'Enthaltene Leistungen', href: '#preise' },
  { label: 'Zusätzliche Services', href: '#' },
  { label: 'Hausbroschüren', href: '#' },
  { label: 'Individuelle Verlinkung', href: '#' },
  { label: 'Arbeitsfelder', href: '#' },
  { label: 'Referenzen', href: '#' },
  { label: 'Kontaktformular', href: '#buchung' },
];

const linkStyle = {
  fontFamily: "'Source Sans 3', sans-serif",
  fontSize: 14,
  color: 'rgba(255,255,255,0.65)',
  textDecoration: 'none',
  lineHeight: 1,
  transition: 'color 0.15s ease',
};

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #1E3A5F 0%, #162D4A 100%)',
      color: 'white',
      paddingTop: 56,
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Top section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38,
                height: 38,
                background: 'var(--ocean)',
                borderRadius: 10,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Waves size={20} color="white" />
              </div>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 20,
                color: 'white',
              }}>
                nordseetraum
              </span>
            </div>
            <p style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: 14,
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.7,
              marginBottom: 20,
            }}>
              Seit 1998 Ihr verlässlicher Partner für Ferienunterkünfte
              an der Nordsee in Ostfriesland.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { icon: Phone, text: '(0 49 71) 92 69 20' },
                { icon: Mail, text: 'info@nordseetraum.de' },
                { icon: MapPin, text: 'Ostfriesland, Niedersachsen' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Icon size={14} color="rgba(246,173,85,0.7)" />
                  <span style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 13,
                    color: 'rgba(255,255,255,0.55)',
                  }}>
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Gäste */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: 16,
              color: 'white',
              marginBottom: 16,
            }}>
              Informationen für Gäste
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {GAESTE_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(246,173,85,0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Vermieter */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: 16,
              color: 'white',
              marginBottom: 16,
            }}>
              Informationen für Vermieter
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {VERMIETER_LINKS.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(246,173,85,0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Weitere Infos */}
          <div>
            <h4 style={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 600,
              fontSize: 16,
              color: 'white',
              marginBottom: 16,
            }}>
              Weitere Informationen
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'Was ist nordseetraum?', href: '#' },
                { label: 'Gästebuch', href: '#' },
                { label: 'Impressum', href: '#' },
                { label: 'Datenschutz', href: '#' },
              ].map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  style={linkStyle}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(246,173,85,0.9)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.65)'}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Social */}
            <div style={{ marginTop: 24 }}>
              <h5 style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600,
                fontSize: 13,
                color: 'rgba(255,255,255,0.5)',
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                marginBottom: 10,
              }}>
                Social Media
              </h5>
              <a
                href="https://www.facebook.com/nordseetraum"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '6px 14px',
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 8,
                  border: '1px solid rgba(255,255,255,0.1)',
                  textDecoration: 'none',
                  color: 'rgba(255,255,255,0.7)',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13,
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
              >
                f
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.08)',
          padding: '20px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 13,
            color: 'rgba(255,255,255,0.35)',
          }}>
            © 2026 nordseetraum – Agentur für Internet, Marketing, Werbung
          </span>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Impressum', 'Datenschutz', 'AGB'].map(label => (
              <a
                key={label}
                href="#"
                style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13,
                  color: 'rgba(255,255,255,0.35)',
                  textDecoration: 'none',
                  transition: 'color 0.15s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.35)'}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
