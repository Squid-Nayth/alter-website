import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/showcaseData';
import { useReveal } from '../hooks/useReveal';

interface PricingSectionProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const { ref, isVisible } = useReveal();
  const [annual, setAnnual] = useState(true);

  return (
    <section id="tarifs" className="alter-section" style={{ scrollMarginTop: 84 }}>
      <div ref={ref} className={`alter-container alter-reveal ${isVisible ? 'is-visible' : ''}`}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 20,
            marginBottom: 40,
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--alter-orange)', letterSpacing: '0.08em', marginBottom: 10 }}>
              TARIFICATION SIMPLE
            </div>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 42px)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: 10,
              }}
            >
              Tarifs lisibles. Sans surprise.
            </h2>
            <p style={{ fontSize: 15, color: 'var(--alter-text-secondary)' }}>
              Par utilisateur et par mois. Ajoutez vos modules selon votre rythme de croissance.
            </p>
          </div>

          <div
            style={{
              display: 'inline-flex',
              padding: 4,
              borderRadius: 999,
              border: '1px solid var(--alter-border)',
              backgroundColor: 'var(--alter-surface)',
              gap: 4,
            }}
          >
            <button
              type="button"
              onClick={() => setAnnual(false)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: 'none',
                backgroundColor: !annual ? 'var(--alter-surface-subtle)' : 'transparent',
                color: !annual ? 'var(--alter-text-primary)' : 'var(--alter-text-muted)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Mensuel
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              style={{
                padding: '7px 14px',
                borderRadius: 999,
                border: 'none',
                backgroundColor: annual ? 'var(--alter-orange)' : 'transparent',
                color: annual ? '#ffffff' : 'var(--alter-text-muted)',
                fontSize: 12.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Annuel (-18 %)
            </button>
          </div>
        </div>

        <div className="alter-grid-3">
          {PRICING_PLANS.map((plan) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            const isCustom = price === 'Devis';

            return (
              <div
                key={plan.id}
                className="alter-card alter-card-interactive liquid-glass"
                style={{
                  padding: 28,
                  borderColor: plan.featured ? 'rgba(255, 107, 0, 0.5)' : 'var(--alter-border)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 24,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                    <h3 style={{ fontSize: 18, fontWeight: 700 }}>{plan.name}</h3>
                    {plan.featured && (
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: 999,
                          backgroundColor: 'var(--alter-orange-soft)',
                          color: 'var(--alter-orange)',
                        }}
                      >
                        Recommandé
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: 13.5, color: 'var(--alter-text-secondary)', marginBottom: 20 }}>
                    {plan.tagline}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 22 }}>
                    <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em' }}>
                      {price}
                    </span>
                    {!isCustom && (
                      <span style={{ fontSize: 13, color: 'var(--alter-text-muted)' }}>
                        / utilisateur / mois
                      </span>
                    )}
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 9,
                          fontSize: 13.5,
                          color: 'var(--alter-text-secondary)',
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--alter-orange)" strokeWidth="2.4">
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(plan.id)}
                  className={plan.featured ? 'alter-btn-primary' : 'alter-btn-secondary'}
                  style={{ width: '100%' }}
                >
                  {plan.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
