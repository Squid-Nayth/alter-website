import React, { useState } from 'react';
import { useReveal } from '../hooks/useReveal';

export const ValueFlowSection: React.FC = () => {
  const { ref, isVisible } = useReveal();
  const [selectedDeal, setSelectedDeal] = useState<'accepted' | 'pending'>('accepted');
  const [toggles, setToggles] = useState({
    helpdesk: true,
    projects: true,
    hr: true,
  });

  return (
    <section id="workflow" className="alter-section" style={{ scrollMarginTop: 84 }}>
      <div
        ref={ref}
        className={`alter-container alter-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* En-tête concret */}
        <div style={{ maxWidth: 650, marginBottom: 38 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--alter-orange)', letterSpacing: '0.08em', marginBottom: 10 }}>
            À QUOI SERT ALTER
          </div>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: 12,
            }}
          >
            Un ERP conçu pour gérer toute l’entreprise.
          </h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
            Plutôt que d’additionner un CRM, un outil de devis, un tableur de stock et un logiciel de support, ALTER réunit vos opérations quotidiennes sur une base commune.
          </p>
        </div>

        {/* Grille 2x2 façon Obsidian avec aperçus UI concrets */}
        <div className="alter-grid-2">
          {/* 1. Ventes & CRM */}
          <div
            className="alter-card alter-card-interactive liquid-glass"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
              overflow: 'hidden',
            }}
          >
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                CRM, Devis & Commandes
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
                Suivez vos prospects, rédigez vos devis avec vos tarifs à jour et convertissez chaque accord en commande client sans aucune ressaisie.
              </p>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid var(--alter-border)',
                backgroundColor: 'var(--alter-surface-subtle)',
                padding: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <span style={{ fontSize: 12.5, fontWeight: 700 }}>Devis #DEV-2026-118 · Maison Nord</span>
                <div style={{ display: 'flex', gap: 4 }}>
                  <button
                    type="button"
                    onClick={() => setSelectedDeal('pending')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      border: 'none',
                      fontSize: 11,
                      fontWeight: 600,
                      cursor: 'pointer',
                      backgroundColor: selectedDeal === 'pending' ? 'var(--alter-surface)' : 'transparent',
                      color: selectedDeal === 'pending' ? 'var(--alter-text-primary)' : 'var(--alter-text-muted)',
                    }}
                  >
                    En attente
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedDeal('accepted')}
                    style={{
                      padding: '3px 9px',
                      borderRadius: 999,
                      border: 'none',
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: 'pointer',
                      backgroundColor: selectedDeal === 'accepted' ? 'var(--alter-orange)' : 'transparent',
                      color: selectedDeal === 'accepted' ? '#ffffff' : 'var(--alter-text-muted)',
                    }}
                  >
                    Signé
                  </button>
                </div>
              </div>

              <div
                style={{
                  borderRadius: 10,
                  border: '1px solid var(--alter-border)',
                  backgroundColor: 'var(--alter-surface)',
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                  fontSize: 12.5,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--alter-text-secondary)' }}>Licences & déploiement</span>
                  <strong>18 500 €</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--alter-text-secondary)' }}>Formation équipes</span>
                  <strong>5 500 €</strong>
                </div>
                <div
                  style={{
                    borderTop: '1px solid var(--alter-border)',
                    paddingTop: 8,
                    display: 'flex',
                    justifyContent: 'space-between',
                    color: selectedDeal === 'accepted' ? 'var(--alter-orange)' : 'var(--alter-text-muted)',
                    fontWeight: 700,
                  }}
                >
                  <span>
                    {selectedDeal === 'accepted' ? '✓ Commande & facture générées' : 'Relance planifiée dans 3 j'}
                  </span>
                  <span>24 000 €</span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Facturation & Trésorerie */}
          <div
            className="alter-card alter-card-interactive liquid-glass"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
              overflow: 'hidden',
            }}
          >
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                Facturation, Achats & Trésorerie
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
                Émettez vos factures, contrôlez vos factures fournisseurs et suivez ce qui entre et sort de votre trésorerie en temps réel.
              </p>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid var(--alter-border)',
                backgroundColor: 'var(--alter-surface-subtle)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {[
                { label: 'Facture #F-084 · EVA Studio', status: 'Encaissée', amount: '+12 400 €', positive: true },
                { label: 'Facture #F-085 · Atelier Lyon', status: 'Échéance J+5', amount: '+4 850 €', positive: true },
                { label: 'Achat #A-031 · Logistique Nord', status: 'Validé', amount: '-2 190 €', positive: false },
              ].map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    backgroundColor: 'var(--alter-surface)',
                    border: '1px solid var(--alter-border)',
                    fontSize: 12.5,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{row.label}</div>
                    <div style={{ fontSize: 11, color: 'var(--alter-text-muted)' }}>{row.status}</div>
                  </div>
                  <span
                    style={{
                      fontWeight: 700,
                      color: row.positive ? 'var(--alter-orange)' : 'var(--alter-text-primary)',
                    }}
                  >
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Stocks & Logistique */}
          <div
            className="alter-card alter-card-interactive liquid-glass"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
              overflow: 'hidden',
            }}
          >
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                Stocks, Dépôts & Réassorts
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
                Suivez vos niveaux de stock sur plusieurs entrepôts, réservez les quantités dès la commande et déclenchez vos achats avant la rupture.
              </p>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid var(--alter-border)',
                backgroundColor: 'var(--alter-surface-subtle)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              {[
                { depot: 'Dépôt Paris · Référence A-102', qty: '142 unités', pct: 78, alert: false },
                { depot: 'Dépôt Lyon · Référence B-408', qty: '4 unités · Seuil bas', pct: 16, alert: true },
                { depot: 'Dépôt Nantes · Référence C-210', qty: '86 unités', pct: 54, alert: false },
              ].map((item) => (
                <div key={item.depot}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                    <span style={{ fontWeight: 600 }}>{item.depot}</span>
                    <span style={{ color: item.alert ? 'var(--alter-orange)' : 'var(--alter-text-muted)', fontWeight: item.alert ? 700 : 500 }}>
                      {item.qty}
                    </span>
                  </div>
                  <div style={{ height: 6, borderRadius: 999, backgroundColor: 'var(--alter-border)', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${item.pct}%`,
                        borderRadius: 999,
                        backgroundColor: item.alert ? 'var(--alter-orange)' : 'var(--alter-text-primary)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Projets, RH & Support */}
          <div
            className="alter-card alter-card-interactive liquid-glass"
            style={{
              padding: 28,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: 24,
              overflow: 'hidden',
            }}
          >
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', marginBottom: 8 }}>
                Projets, Équipes & Support Client
              </h3>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
                Pilotez vos livrables internes, gérez les congés et habilitations RH, et résolvez les tickets clients avec tout l’historique sous les yeux.
              </p>
            </div>

            <div
              style={{
                borderRadius: 14,
                border: '1px solid var(--alter-border)',
                backgroundColor: 'var(--alter-surface-subtle)',
                padding: 16,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {[
                { key: 'helpdesk' as const, title: 'HelpDesk & Tickets clients', sub: 'Lié automatiquement aux factures et contrats' },
                { key: 'projects' as const, title: 'Projets & suivi du temps', sub: 'Imputation directe sur les budgets clients' },
                { key: 'hr' as const, title: 'Équipes, congés & droits RBAC', sub: 'Accès cloisonnés par service et filiale' },
              ].map((item) => {
                const enabled = toggles[item.key];
                return (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      padding: '10px 12px',
                      borderRadius: 10,
                      backgroundColor: 'var(--alter-surface)',
                      border: '1px solid var(--alter-border)',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12.5, fontWeight: 700 }}>{item.title}</div>
                      <div style={{ fontSize: 11, color: 'var(--alter-text-muted)' }}>{item.sub}</div>
                    </div>
                    <button
                      type="button"
                      aria-label={`Basculer ${item.title}`}
                      onClick={() => setToggles((prev) => ({ ...prev, [item.key]: !prev[item.key] }))}
                      style={{
                        width: 38,
                        height: 22,
                        borderRadius: 999,
                        border: 'none',
                        padding: 2,
                        cursor: 'pointer',
                        backgroundColor: enabled ? 'var(--alter-orange)' : 'var(--alter-border-strong)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: enabled ? 'flex-end' : 'flex-start',
                        flexShrink: 0,
                        transition: 'background-color 0.18s ease',
                      }}
                    >
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          backgroundColor: '#ffffff',
                        }}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
