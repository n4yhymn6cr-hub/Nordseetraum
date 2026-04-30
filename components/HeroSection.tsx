'use client';

import { useState } from 'react';
import { Search, Calendar, Users, MapPin, Home } from 'lucide-react';
import { LOCATIONS, ACCOMMODATION_TYPES } from '@/lib/data';

export default function HeroSection() {
  const [anreise, setAnreise] = useState('');
  const [abreise, setAbreise] = useState('');
  const [gaeste, setGaeste] = useState('2');
  const [ort, setOrt] = useState('in allen Orten');
  const [typ, setTyp] = useState('Alle Unterkunftsarten');

  const inputStyle = {
    width: '100%',
    padding: '10px 14px 10px 36px',
    border: '1.5px solid rgba(212,184,150,0.6)',
    borderRadius: 8,
    background: 'white',
    fontFamily: "'Source Sans 3', sans-serif",
    fontSize: 14,
    color: 'var(--slate)',
    outline: 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  } as React.CSSProperties;

  const labelStyle = {
    display: 'block',
    fontFamily: "'Source Sans 3', sans-serif",
    fontWeight: 600,
    fontSize: 11,
    letterSpacing: '0.6px',
    textTransform: 'uppercase' as const,
    color: 'var(--ocean)',
    marginBottom: 6,
  };

  const iconWrap = {
    position: 'absolute' as const,
    left: 10,
    top: '50%',
    transform: 'translateY(-50%)',
    pointerEvents: 'none' as const,
    color: 'var(--mist)',
  };

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient simulating coastal scene */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(
              180deg,
              #1a3a5c 0%,
              #2B6CB0 25%,
              #4A90D9 45%,
              #6CB4E4 58%,
              #8FC5E8 65%,
              #B8D8EC 72%,
              #D4E8D0 80%,
              #8B9E6C 88%,
              #6B7B50 100%
            )
          `,
        }}
      />

      {/* Ocean wave layers */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '35%',
        background: 'linear-gradient(180deg, transparent 0%, rgba(107,144,180,0.3) 40%, rgba(43,108,176,0.5) 100%)',
      }} />

      {/* Sun glow */}
      <div style={{
        position: 'absolute',
        top: '12%',
        left: '50%',
        transform: 'translateX(-50%)',
        width: 200,
        height: 200,
        background: 'radial-gradient(circle, rgba(246,173,85,0.4) 0%, rgba(246,173,85,0.1) 50%, transparent 70%)',
        borderRadius: '50%',
      }} />

      {/* Sand dunes / beach at bottom */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '22%',
        background: 'linear-gradient(180deg, transparent 0%, #C8A870 60%, #B89050 100%)',
        borderRadius: '120% 120% 0 0 / 40% 40% 0 0',
      }} />

      {/* Subtle texture overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.25) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.35) 100%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative',
        zIndex: 10,
        width: '100%',
        maxWidth: 960,
        margin: '0 auto',
        padding: '100px 24px 60px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        {/* Eyebrow */}
        <div
          className="animate-fade-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(246,173,85,0.2)',
            border: '1px solid rgba(246,173,85,0.5)',
            borderRadius: 100,
            padding: '5px 14px',
            marginBottom: 20,
          }}
        >
          <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--sun)' }} />
          <span style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            letterSpacing: '0.8px',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.9)',
          }}>
            Seit 1998 – Ihr Nordsee-Partner
          </span>
        </div>

        {/* Headline */}
        <h1
          className="animate-fade-up delay-100"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: 'clamp(32px, 5.5vw, 60px)',
            fontWeight: 700,
            color: 'white',
            textAlign: 'center',
            lineHeight: 1.15,
            marginBottom: 16,
            textShadow: '0 2px 20px rgba(0,0,0,0.3)',
            maxWidth: 780,
          }}
        >
          Finden Sie Ihre<br />
          <em style={{ fontStyle: 'italic', color: '#F6D795' }}>Ferienunterkunft</em>{' '}
          an der Nordsee
        </h1>

        <p
          className="animate-fade-up delay-200"
          style={{
            fontFamily: "'Source Sans 3', sans-serif",
            fontSize: 18,
            color: 'rgba(255,255,255,0.88)',
            textAlign: 'center',
            marginBottom: 36,
            maxWidth: 520,
            lineHeight: 1.6,
            textShadow: '0 1px 8px rgba(0,0,0,0.2)',
          }}
        >
          Über 60 Orte in Ostfriesland — Ferienwohnungen, Ferienhäuser,
          Hotels und Bauernhöfe direkt am Meer.
        </p>

        {/* Search form */}
        <div
          className="animate-fade-up delay-300 search-glass"
          style={{
            width: '100%',
            maxWidth: 860,
            borderRadius: 16,
            padding: '24px 28px',
            boxShadow: '0 24px 60px rgba(0,0,0,0.2), 0 8px 20px rgba(0,0,0,0.1)',
          }}
        >
          {/* Row 1: dates + guests */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginBottom: 16 }}>
            {/* Anreise */}
            <div>
              <label style={labelStyle}>Anreise</label>
              <div style={{ position: 'relative' }}>
                <span style={iconWrap}><Calendar size={15} /></span>
                <input
                  type="date"
                  value={anreise}
                  onChange={(e) => setAnreise(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ocean)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.12)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,184,150,0.6)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Abreise */}
            <div>
              <label style={labelStyle}>Abreise</label>
              <div style={{ position: 'relative' }}>
                <span style={iconWrap}><Calendar size={15} /></span>
                <input
                  type="date"
                  value={abreise}
                  onChange={(e) => setAbreise(e.target.value)}
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ocean)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.12)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,184,150,0.6)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            {/* Gäste */}
            <div>
              <label style={labelStyle}>Gäste</label>
              <div style={{ position: 'relative' }}>
                <span style={iconWrap}><Users size={15} /></span>
                <select
                  value={gaeste}
                  onChange={(e) => setGaeste(e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ocean)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.12)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,184,150,0.6)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Gast' : 'Gäste'}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Row 2: location + type + button */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 16, alignItems: 'end' }}>
            {/* Ort */}
            <div>
              <label style={labelStyle}>Ort</label>
              <div style={{ position: 'relative' }}>
                <span style={iconWrap}><MapPin size={15} /></span>
                <select
                  value={ort}
                  onChange={(e) => setOrt(e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ocean)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.12)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,184,150,0.6)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {LOCATIONS.map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Unterkunftsart */}
            <div>
              <label style={labelStyle}>Unterkunftsart</label>
              <div style={{ position: 'relative' }}>
                <span style={iconWrap}><Home size={15} /></span>
                <select
                  value={typ}
                  onChange={(e) => setTyp(e.target.value)}
                  style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'var(--ocean)';
                    e.target.style.boxShadow = '0 0 0 3px rgba(43,108,176,0.12)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(212,184,150,0.6)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  {ACCOMMODATION_TYPES.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Search Button */}
            <button
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '11px 28px',
                background: 'var(--ocean)',
                color: 'white',
                border: 'none',
                borderRadius: 8,
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                cursor: 'pointer',
                transition: 'background 0.2s ease, transform 0.15s ease, box-shadow 0.2s ease',
                whiteSpace: 'nowrap' as const,
                boxShadow: '0 4px 16px rgba(43,108,176,0.35)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'var(--ocean-dark)';
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(43,108,176,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'var(--ocean)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(43,108,176,0.35)';
              }}
            >
              <Search size={16} />
              Suchen
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div
          className="animate-fade-up delay-400"
          style={{
            display: 'flex',
            gap: 40,
            marginTop: 32,
            flexWrap: 'wrap' as const,
            justifyContent: 'center',
          }}
        >
          {[
            { n: '60+', label: 'Orte' },
            { n: '500+', label: 'Unterkünfte' },
            { n: '25 Jahre', label: 'Erfahrung' },
            { n: '4.8 ★', label: 'Bewertung' },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Playfair Display', serif",
                fontWeight: 700,
                fontSize: 22,
                color: '#F6D795',
                textShadow: '0 1px 6px rgba(0,0,0,0.2)',
              }}>
                {stat.n}
              </div>
              <div style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontSize: 12,
                color: 'rgba(255,255,255,0.75)',
                textTransform: 'uppercase' as const,
                letterSpacing: '0.5px',
              }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Wave at bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, lineHeight: 0 }}>
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: 60 }}>
          <path d="M0 30 C240 60 480 0 720 30 C960 60 1200 0 1440 30 L1440 60 L0 60 Z" fill="#F5EDD8" />
        </svg>
      </div>
    </section>
  );
}
