'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '@/lib/data';

function Stars({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: 3 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{ fontSize: 16, color: s <= rating ? '#E07B0D' : '#d4c5a9' }}>★</span>
      ))}
    </div>
  );
}

export default function BewertungenSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((current - 1 + REVIEWS.length) % REVIEWS.length);
  const next = () => setCurrent((current + 1) % REVIEWS.length);

  const review = REVIEWS[current];

  return (
    <section id="bewertungen" style={{
      padding: '80px 0',
      background: 'var(--ocean)',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Decorative elements */}
      <div style={{
        position: 'absolute',
        top: -60,
        left: -60,
        width: 300,
        height: 300,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.04)',
      }} />
      <div style={{
        position: 'absolute',
        bottom: -80,
        right: -40,
        width: 360,
        height: 360,
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.04)',
      }} />

      {/* Wave top */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: 50 }}>
          <path d="M0 25 C240 50 480 0 720 25 C960 50 1200 0 1440 25 L1440 0 L0 0 Z" fill="#EAD9C0" />
        </svg>
      </div>

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '20px 24px 0', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(246,173,85,0.2)',
            border: '1px solid rgba(246,173,85,0.4)',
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
              color: 'rgba(246,173,85,0.9)',
            }}>
              Gästestimmen
            </span>
          </div>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 700,
            color: 'white',
            marginBottom: 10,
          }}>
            Was unsere Gäste sagen
          </h2>
          <p style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 16,
            color: 'rgba(255,255,255,0.65)',
          }}>
            Über 1.000 zufriedene Urlauber an der Nordsee
          </p>
        </div>

        {/* Review card */}
        <div style={{
          background: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 24,
          padding: '40px 44px',
          position: 'relative',
        }}>
          {/* Quote icon */}
          <div style={{
            position: 'absolute',
            top: 28,
            right: 32,
            opacity: 0.15,
          }}>
            <Quote size={48} color="white" />
          </div>

          <Stars rating={review.rating} />

          <p style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(16px, 2.2vw, 20px)',
            fontStyle: 'italic',
            color: 'rgba(255,255,255,0.92)',
            lineHeight: 1.65,
            margin: '20px 0 28px',
            fontWeight: 400,
          }}>
            „{review.text}"
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'rgba(246,173,85,0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 18, color: '#F6AD55' }}>
                {review.name[0]}
              </span>
            </div>
            <div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: 'white',
              }}>
                {review.name}
              </div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 13,
                color: 'rgba(255,255,255,0.55)',
              }}>
                {review.location} · {review.date}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 12,
                color: 'rgba(255,255,255,0.4)',
                marginBottom: 2,
              }}>
                Aufenthalt in
              </div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: 'rgba(255,255,255,0.7)',
              }}>
                {review.property}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginTop: 32 }}>
          <button
            onClick={prev}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            <ChevronLeft size={20} />
          </button>

          {/* Dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  borderRadius: 100,
                  background: i === current ? '#F6AD55' : 'rgba(255,255,255,0.3)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  padding: 0,
                }}
              />
            ))}
          </div>

          <button
            onClick={next}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s ease',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Wave bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 50" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: 50 }}>
          <path d="M0 25 C240 0 480 50 720 25 C960 0 1200 50 1440 25 L1440 50 L0 50 Z" fill="var(--sand)" />
        </svg>
      </div>
    </section>
  );
}
