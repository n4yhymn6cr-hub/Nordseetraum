'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Waves } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Unterkünfte', href: '#unterkunfte' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Preise', href: '#preise' },
  { label: 'Bewertungen', href: '#bewertungen' },
  { label: 'Kontakt', href: '#buchung' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'background 0.3s ease, box-shadow 0.3s ease, padding 0.3s ease',
        background: scrolled ? 'rgba(245, 237, 216, 0.97)' : 'transparent',
        boxShadow: scrolled ? '0 2px 20px rgba(43,108,176,0.1)' : 'none',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
      }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: scrolled ? 64 : 80, transition: 'height 0.3s ease' }}>
          {/* Logo */}
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <div style={{
              width: 36, height: 36,
              background: 'var(--ocean)',
              borderRadius: 10,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Waves size={20} color="white" />
            </div>
            <div>
              <span style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 20,
                color: scrolled ? 'var(--ocean-dark)' : 'white',
                letterSpacing: '-0.3px',
                transition: 'color 0.3s ease',
                textShadow: scrolled ? 'none' : '0 1px 8px rgba(0,0,0,0.3)',
              }}>
                nordseetraum
              </span>
              <div style={{
                fontSize: 10,
                color: scrolled ? 'var(--mist)' : 'rgba(255,255,255,0.8)',
                fontFamily: "'Source Sans 3', sans-serif",
                letterSpacing: '0.5px',
                textTransform: 'uppercase',
                lineHeight: 1,
                transition: 'color 0.3s ease',
              }}>
                Ihr Nordsee-Portal
              </div>
            </div>
          </a>

          {/* Desktop nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  padding: '8px 14px',
                  borderRadius: 8,
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 500,
                  fontSize: 15,
                  color: scrolled ? 'var(--slate)' : 'white',
                  textDecoration: 'none',
                  transition: 'background 0.15s ease, color 0.15s ease',
                  textShadow: scrolled ? 'none' : '0 1px 6px rgba(0,0,0,0.25)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = scrolled ? 'rgba(43,108,176,0.1)' : 'rgba(255,255,255,0.15)';
                  e.currentTarget.style.color = scrolled ? 'var(--ocean)' : 'white';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = scrolled ? 'var(--slate)' : 'white';
                }}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#buchung"
              style={{
                marginLeft: 8,
                padding: '9px 20px',
                borderRadius: 8,
                background: 'var(--ocean)',
                color: 'white',
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600,
                fontSize: 15,
                textDecoration: 'none',
                transition: 'background 0.2s ease, transform 0.15s ease',
                boxShadow: '0 2px 12px rgba(43,108,176,0.3)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--ocean-dark)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--ocean)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Jetzt anfragen
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: scrolled ? 'var(--slate)' : 'white',
              cursor: 'pointer',
              padding: 8,
            }}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(245, 237, 216, 0.98)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid var(--dune)',
          padding: '12px 24px 20px',
        }}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '12px 0',
                borderBottom: '1px solid rgba(212,184,150,0.3)',
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 500,
                fontSize: 16,
                color: 'var(--slate)',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#buchung"
            onClick={() => setMenuOpen(false)}
            style={{
              display: 'block',
              marginTop: 16,
              padding: '12px 20px',
              borderRadius: 8,
              background: 'var(--ocean)',
              color: 'white',
              fontFamily: "'Source Sans 3', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            Jetzt anfragen
          </a>
        </div>
      )}
    </nav>
  );
}
