import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/showcaseData';
import { useReveal } from '../hooks/useReveal';

export const FaqSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="alter-section" style={{ scrollMarginTop: 84 }}>
      <div
        ref={ref}
        className={`alter-container alter-reveal ${isVisible ? 'is-visible' : ''}`}
        style={{ maxWidth: 780 }}
      >
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--alter-orange)', letterSpacing: '0.08em', marginBottom: 10 }}>
            QUESTIONS FRÉQUENTES
          </div>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
            }}
          >
            Tout comprendre avant la démo.
          </h2>
        </div>

        <div className="alter-card liquid-glass" style={{ overflow: 'hidden' }}>
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                style={{
                  borderBottom: idx < FAQ_ITEMS.length - 1 ? '1px solid var(--alter-border)' : 'none',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '20px 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 16,
                    background: 'none',
                    border: 'none',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--alter-text-primary)' }}>
                    {item.question}
                  </span>
                  <span
                    style={{
                      fontSize: 18,
                      color: isOpen ? 'var(--alter-orange)' : 'var(--alter-text-muted)',
                      transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                      transition: 'transform 0.16s ease',
                      flexShrink: 0,
                    }}
                  >
                    +
                  </span>
                </button>
                {isOpen && (
                  <div
                    style={{
                      padding: '0 24px 20px',
                      fontSize: 14,
                      lineHeight: 1.65,
                      color: 'var(--alter-text-secondary)',
                      animation: 'fadeIn 0.2s ease',
                    }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
