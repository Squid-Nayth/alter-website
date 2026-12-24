import React from 'react';
import { SUB_PAGES, type PageId } from '../data/navigationData';
import { FaqSection } from './FaqSection';
import { PricingSection } from './PricingSection';

interface SubPageViewProps {
  page: Exclude<PageId, 'home'>;
  onNavigate: (page: PageId) => void;
  onOpenDemo: (planId?: string) => void;
}

export const SubPageView: React.FC<SubPageViewProps> = ({
  page,
  onNavigate,
  onOpenDemo,
}) => {
  if (page === 'tarifs') {
    return (
      <div style={{ paddingTop: 64 }}>
        <PricingSection onSelectPlan={(planId) => onOpenDemo(planId)} />
        <FaqSection />
      </div>
    );
  }

  const content = SUB_PAGES[page];

  return (
    <section style={{ position: 'relative', zIndex: 50, paddingTop: 124, paddingBottom: 88 }}>
      <div className="alter-container">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '6px 12px',
            borderRadius: 999,
            border: '1px solid var(--alter-border)',
            backgroundColor: 'var(--alter-surface)',
            fontSize: 12.5,
            fontWeight: 600,
            color: 'var(--alter-text-secondary)',
            cursor: 'pointer',
            marginBottom: 26,
          }}
        >
          ← Retour à l’accueil
        </button>

        <div style={{ maxWidth: 720, marginBottom: 42 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--alter-orange)', letterSpacing: '0.08em', marginBottom: 10 }}>
            {content.eyebrow}
          </div>
          <h1
            style={{
              fontSize: 'clamp(36px, 5vw, 54px)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.035em',
              marginBottom: 16,
            }}
          >
            {content.title} {content.accent}
          </h1>
          <p style={{ fontSize: 16.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)', marginBottom: 28 }}>
            {content.subtitle}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <button type="button" onClick={() => onOpenDemo('growth')} className="alter-btn-primary">
              {content.ctaPrimary}
            </button>
            <button type="button" onClick={() => onOpenDemo('growth')} className="alter-btn-secondary">
              {content.ctaSecondary}
            </button>
          </div>
        </div>

        {/* Espace réservé pour le contenu à compléter */}
        <div style={{ minHeight: 220 }} />
      </div>
    </section>
  );
};
