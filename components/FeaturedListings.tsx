'use client';

import { Wifi, PawPrint, Accessibility, UtensilsCrossed, Waves, Trees } from 'lucide-react';
import { FEATURED_LISTINGS } from '@/lib/data';

function StarRating({ rating }: { rating: number }) {
  return (
    <div style={{ display: 'flex', gap: 2 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s} style={{
          fontSize: 13,
          color: s <= Math.round(rating) ? '#E07B0D' : '#d4c5a9',
        }}>★</span>
      ))}
    </div>
  );
}

const AMENITY_ICONS: Record<string, { icon: React.ComponentType<{ size: number; color: string }>, label: string, color: string }> = {
  wifi: { icon: Wifi, label: 'WLAN', color: '#2B6CB0' },
  pets: { icon: PawPrint, label: 'Haustiere', color: '#48856A' },
  accessible: { icon: Accessibility, label: 'Barrierefrei', color: '#7B5CC6' },
  breakfast: { icon: UtensilsCrossed, label: 'Frühstück', color: '#C67B5C' },
  sauna: { icon: Waves, label: 'Sauna', color: '#2B8CB0' },
  terrace: { icon: Trees, label: 'Terrasse', color: '#5C8A4A' },
  horses: { icon: Trees, label: 'Reiten', color: '#9A7040' },
};

export default function FeaturedListings() {
  return (
    <section style={{ padding: '80px 0', background: 'var(--sand-dark)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
          <div>
            <div style={{
              display: 'inline-block',
              background: 'rgba(43,108,176,0.1)',
              borderRadius: 100,
              padding: '4px 14px',
              marginBottom: 12,
            }}>
              <span style={{
                fontFamily: "'Source Sans 3', sans-serif",
                fontWeight: 600,
                fontSize: 12,
                letterSpacing: '0.7px',
                textTransform: 'uppercase' as const,
                color: 'var(--ocean)',
              }}>
                Ausgewählte Unterkünfte
              </span>
            </div>
            <h2 style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: 'clamp(26px, 3.5vw, 40px)',
              fontWeight: 700,
              color: 'var(--slate)',
              lineHeight: 1.2,
            }}>
              Empfehlungen unserer Vermieter
            </h2>
          </div>
          <a
            href="#"
            style={{
              fontFamily: "'Source Sans 3', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              color: 'var(--ocean)',
              textDecoration: 'none',
              borderBottom: '2px solid var(--sun)',
              paddingBottom: 2,
            }}
          >
            Alle Unterkünfte anzeigen →
          </a>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {FEATURED_LISTINGS.map((listing) => (
            <div
              key={listing.id}
              className="card-lift"
              style={{
                background: 'white',
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgba(212,184,150,0.25)',
                boxShadow: '0 4px 16px rgba(43,108,176,0.06)',
                cursor: 'pointer',
              }}
            >
              {/* Image placeholder */}
              <div style={{
                height: 190,
                background: `linear-gradient(135deg, ${listing.color} 0%, ${listing.color}99 100%)`,
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                {/* Decorative waves pattern */}
                <svg width="80" height="40" viewBox="0 0 80 40" fill="none" style={{ opacity: 0.3 }}>
                  <path d="M0 20 C13 10 27 30 40 20 C53 10 67 30 80 20" stroke="#2B6CB0" strokeWidth="2.5" fill="none" />
                  <path d="M0 30 C13 20 27 40 40 30 C53 20 67 40 80 30" stroke="#2B6CB0" strokeWidth="1.5" fill="none" />
                </svg>
                {/* Type badge */}
                <div style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  background: 'rgba(255,255,255,0.9)',
                  borderRadius: 6,
                  padding: '3px 10px',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 600,
                  fontSize: 12,
                  color: 'var(--slate)',
                }}>
                  {listing.type}
                </div>
                {/* Price badge */}
                <div style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  background: 'var(--ocean)',
                  borderRadius: 6,
                  padding: '3px 10px',
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontWeight: 700,
                  fontSize: 13,
                  color: 'white',
                }}>
                  ab {listing.priceFrom} €
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: '18px 20px 20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                  <h3 style={{
                    fontFamily: "'Playfair Display', serif",
                    fontWeight: 600,
                    fontSize: 18,
                    color: 'var(--slate)',
                    lineHeight: 1.3,
                    flex: 1,
                  }}>
                    {listing.name}
                  </h3>
                </div>

                <p style={{
                  fontFamily: "'Source Sans 3', sans-serif",
                  fontSize: 13,
                  color: 'var(--mist)',
                  marginBottom: 10,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}>
                  📍 {listing.location} · {listing.guests} Gäste · {listing.bedrooms} Schlafzimmer
                </p>

                {/* Rating */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                  <StarRating rating={listing.rating} />
                  <span style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontWeight: 600,
                    fontSize: 13,
                    color: 'var(--slate)',
                  }}>
                    {listing.rating}
                  </span>
                  <span style={{
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontSize: 13,
                    color: 'var(--mist)',
                  }}>
                    ({listing.reviews} Bewertungen)
                  </span>
                </div>

                {/* Amenities */}
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                  {listing.amenities.map(a => {
                    const amenity = AMENITY_ICONS[a];
                    if (!amenity) return null;
                    const Icon = amenity.icon;
                    return (
                      <div
                        key={a}
                        title={amenity.label}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 4,
                          background: 'var(--sand)',
                          borderRadius: 6,
                          padding: '3px 8px',
                        }}
                      >
                        <Icon size={12} color={amenity.color} />
                        <span style={{
                          fontFamily: "'Source Sans 3', sans-serif",
                          fontSize: 11,
                          fontWeight: 500,
                          color: 'var(--mist)',
                        }}>
                          {amenity.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <a
                  href="#buchung"
                  style={{
                    display: 'block',
                    width: '100%',
                    padding: '10px',
                    background: 'var(--sand)',
                    border: '1.5px solid var(--dune)',
                    borderRadius: 8,
                    fontFamily: "'Source Sans 3', sans-serif",
                    fontWeight: 600,
                    fontSize: 14,
                    color: 'var(--ocean)',
                    textDecoration: 'none',
                    textAlign: 'center',
                    transition: 'background 0.15s ease, border-color 0.15s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--ocean)';
                    e.currentTarget.style.color = 'white';
                    e.currentTarget.style.borderColor = 'var(--ocean)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'var(--sand)';
                    e.currentTarget.style.color = 'var(--ocean)';
                    e.currentTarget.style.borderColor = 'var(--dune)';
                  }}
                >
                  Jetzt anfragen
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
