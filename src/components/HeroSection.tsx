import React from 'react';
import { HERO_STATS } from '../data/showcaseData';
import { MacbookVideoShowcase } from './MacbookVideoShowcase';
import { AlterWiiAppIcon } from './AlterWiiAppIcon';

interface HeroSectionProps {
  onOpenDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenDemo }) => {
  return (
    <section
      style={{
        position: 'relative',
        zIndex: 50,
        paddingTop: 235,
        paddingBottom: 52,
        overflowX: 'clip',
      }}
    >
      <div className="alter-hero-spotlight" aria-hidden="true" />

      <div className="alter-container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        {/* Titre éditorial fort */}
        <h1
          className="alter-hero-stagger-2"
          style={{
            maxWidth: 800,
            margin: '0 auto 16px',
            fontSize: 'clamp(40px, 6vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.03,
            letterSpacing: '-0.036em',
            color: 'var(--alter-text-primary)',
          }}
        >
          Tout votre métier. Dans un seul bureau.
        </h1>

        {/* Explication claire de l'outil */}
        <p
          className="alter-hero-stagger-3"
          style={{
            maxWidth: 610,
            margin: '0 auto 26px',
            fontSize: 16,
            lineHeight: 1.58,
            color: 'var(--alter-text-secondary)',
            fontWeight: 400,
          }}
        >
          Remplacez vos logiciels dispersés par une suite unifiée :{' '}
          <strong style={{ color: 'var(--alter-text-primary)', fontWeight: 600 }}>
            CRM, Devis, Facturation, Stocks, RH, Support et Assistant IA
          </strong>{' '}
          partagent la même base de données temps réel.
        </p>

        {/* Actions */}
        <div
          className="alter-hero-stagger-4"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <button type="button" onClick={onOpenDemo} className="alter-btn-primary">
            Essayer ALTER gratuitement
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>

          <button type="button" onClick={onOpenDemo} className="alter-btn-secondary">
            Demander une démo
          </button>
        </div>

        {/* Séquence MacBook Three.js animée au scroll */}
        <div id="demo" style={{ marginTop: -490, scrollMarginTop: 92 }}>
          <MacbookVideoShowcase />
        </div>

        {/* Bande de preuves chiffrées */}
        <div
          className="alter-card alter-card-glass alter-grid-4 liquid-glass"
          style={{
            maxWidth: 960,
            margin: '18px auto 0',
            padding: '18px 20px',
            borderRadius: 18,
            textAlign: 'left',
          }}
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '4px 8px',
                minWidth: 0,
                position: 'relative',
                zIndex: 1,
              }}
            >
              <AlterWiiAppIcon appId={stat.theme} iconSrc={stat.icon} size={44} variant="solid" />
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    color: 'var(--alter-orange)',
                    lineHeight: 1.1,
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--alter-text-secondary)', marginTop: 2, lineHeight: 1.4 }}>
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
