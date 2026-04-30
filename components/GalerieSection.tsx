'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '@/lib/data';

const CATEGORIES = ['Alle', 'Häuser', 'Strände', 'Umgebung'];

export default function GalerieSection() {
  const [activeCategory, setActiveCategory] = useState('Alle');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === 'Alle'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(i => i.category === activeCategory);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () => lightboxIndex !== null && setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  const next = () => lightboxIndex !== null && setLightboxIndex((lightboxIndex + 1) % filtered.length);

  return (
    <section id="galerie" style={{ padding: '80px 0', background: 'var(--sand)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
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
              Impressionen
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: 700,
            color: 'var(--slate)',
            marginBottom: 14,
          }}>
            Die Nordsee erleben
          </h2>
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 17,
            color: 'var(--mist)',
            maxWidth: 440,
            margin: '0 auto 28px',
            lineHeight: 1.6,
          }}>
            Häuser, Strände und die unvergleichliche Natur Ostfrieslands.
          </p>

          {/* Category filter */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '8px 18px',
                  borderRadius: 100,
                  border: activeCategory === cat ? '1.5px solid var(--ocean)' : '1.5px solid var(--dune)',
                  background: activeCategory === cat ? 'var(--ocean)' : 'white',
                  color: activeCategory === cat ? 'white' : 'var(--slate)',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 500,
                  fontSize: 14,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="masonry-grid">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="masonry-item"
              onClick={() => openLightbox(idx)}
              style={{
                borderRadius: 12,
                overflow: 'hidden',
                cursor: 'pointer',
                position: 'relative',
                height: item.height,
                background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}bb 100%)`,
                transition: 'transform 0.25s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.02)';
                const overlay = e.currentTarget.querySelector('.gallery-overlay') as HTMLElement;
                if (overlay) overlay.style.opacity = '1';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                const overlay = e.currentTarget.querySelector('.gallery-overlay') as HTMLElement;
                if (overlay) overlay.style.opacity = '0';
              }}
            >
              {/* Decorative SVG inside */}
              <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.15 }} viewBox="0 0 200 200" fill="none">
                <circle cx="100" cy="100" r="80" stroke="#2B6CB0" strokeWidth="1" />
                <path d="M20 120 C60 100 100 140 140 120 C170 110 185 130 200 120" stroke="#2B6CB0" strokeWidth="1.5" fill="none" />
              </svg>

              {/* Overlay */}
              <div
                className="gallery-overlay"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 40%, rgba(43,76,130,0.8) 100%)',
                  opacity: 0,
                  transition: 'opacity 0.25s ease',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 14,
                }}
              >
                <div>
                  <div style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: '0.5px',
                    textTransform: 'uppercase' as const,
                    color: 'rgba(255,255,255,0.7)',
                    marginBottom: 3,
                  }}>
                    {item.category}
                  </div>
                  <div style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 600,
                    fontSize: 15,
                    color: 'white',
                  }}>
                    {item.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            style={{
              position: 'absolute',
              top: 20,
              right: 20,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 44,
              height: 44,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <X size={22} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            style={{
              position: 'absolute',
              left: 20,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <ChevronLeft size={24} />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: 'min(700px, 90vw)',
              height: 'min(500px, 70vh)',
              borderRadius: 16,
              background: `linear-gradient(135deg, ${filtered[lightboxIndex].color} 0%, ${filtered[lightboxIndex].color}99 100%)`,
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <svg style={{ width: '60%', height: '60%', opacity: 0.15 }} viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="80" stroke="#2B6CB0" strokeWidth="1.5" />
              <path d="M20 120 C60 100 100 140 140 120 C170 110 185 130 200 120" stroke="#2B6CB0" strokeWidth="2" fill="none" />
            </svg>
            <div style={{
              position: 'absolute',
              bottom: 24,
              left: 24,
              right: 24,
            }}>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.5px',
                textTransform: 'uppercase' as const,
                color: 'rgba(45,55,72,0.6)',
                marginBottom: 4,
              }}>
                {filtered[lightboxIndex].category}
              </div>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 600,
                fontSize: 20,
                color: 'var(--slate)',
              }}>
                {filtered[lightboxIndex].label}
              </div>
            </div>
            <div style={{
              position: 'absolute',
              top: 16,
              right: 16,
              fontFamily: "'Source Sans 3', sans-serif",
              fontSize: 13,
              color: 'rgba(45,55,72,0.5)',
            }}>
              {lightboxIndex + 1} / {filtered.length}
            </div>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            style={{
              position: 'absolute',
              right: 20,
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: 48,
              height: 48,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'white',
            }}
          >
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </section>
  );
}
