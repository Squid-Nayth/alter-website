import React from 'react';
import { FOOTER_COLUMNS, type PageId } from '../data/navigationData';
import { AlterLogoA } from './AlterLogoA';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemo }) => {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 50,
        borderTop: '1px solid var(--alter-border)',
        backgroundColor: 'var(--alter-surface)',
        padding: '64px 0 44px',
      }}
    >
      <div className="alter-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(220px, 1.1fr) repeat(4, minmax(0, 1fr))',
            gap: 32,
          }}
          className="alter-footer-grid"
        >
          {/* Colonne gauche : Logo + accroche */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 24 }}>
            <div>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 9,
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  marginBottom: 24,
                }}
              >
                <AlterLogoA size={22} />
                <span style={{ fontSize: 16, fontWeight: 800, letterSpacing: '0.1em' }}>ALTER</span>
              </button>

              <p
                style={{
                  fontSize: 13.5,
                  lineHeight: 1.55,
                  color: 'var(--alter-text-secondary)',
                  maxWidth: 230,
                }}
              >
                Le bureau tout-en-un pour piloter toute votre entreprise.
              </p>
            </div>
          </div>

          {/* 4 colonnes de liens */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--alter-text-primary)', marginBottom: 14 }}>
                {col.title}
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() =>
                        link.label === 'Demander une démo' ? onOpenDemo() : onNavigate(link.page)
                      }
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        fontSize: 13.5,
                        color: 'var(--alter-text-secondary)',
                        cursor: 'pointer',
                        lineHeight: 1.45,
                      }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                {col.title === 'Produit' && (
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('produit')}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        textAlign: 'left',
                        fontSize: 13.5,
                        color: 'var(--alter-text-muted)',
                        cursor: 'pointer',
                        lineHeight: 1.45,
                      }}
                    >
                      Plus d’informations →
                    </button>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* Barre inférieure */}
        <div
          style={{
            marginTop: 48,
            paddingTop: 22,
            borderTop: '1px solid var(--alter-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 16,
            fontSize: 12.5,
            color: 'var(--alter-text-muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <span>© {new Date().getFullYear()} ALTER</span>
            <button
              type="button"
              onClick={() => onNavigate('legal')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 'inherit' }}
            >
              Paramètres des cookies
            </button>
          </div>

          <div
            className="liquid-glass"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '7px 12px 7px 14px',
              borderRadius: 999,
              border: '1px solid var(--alter-border)',
              color: 'var(--alter-text-primary)',
              fontWeight: 600,
              fontSize: 12.5,
              cursor: 'pointer',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.6 2.6 2.6 15.4 0 18M12 3c-2.6 2.6-2.6 15.4 0 18" />
            </svg>
            <span>Français (France)</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      </div>
    </footer>
  );
};
