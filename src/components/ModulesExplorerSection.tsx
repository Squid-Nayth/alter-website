import React, { useState } from 'react';
import { ALTER_MODULES } from '../data/showcaseData';
import { useReveal } from '../hooks/useReveal';
import { AlterLogoA } from './AlterLogoA';
import { AlterWiiAppIcon } from './AlterWiiAppIcon';

interface ModulesExplorerSectionProps {
  onRequestModuleDemo: () => void;
}

const ORBIT_MODULES = ALTER_MODULES.slice(0, 12);

export const ModulesExplorerSection: React.FC<ModulesExplorerSectionProps> = ({
  onRequestModuleDemo,
}) => {
  const { ref, isVisible } = useReveal();
  const [selectedId, setSelectedId] = useState<string>(ORBIT_MODULES[0].id);
  const [isPaused, setIsPaused] = useState(false);

  const selectedModule =
    ALTER_MODULES.find((m) => m.id === selectedId) ?? ALTER_MODULES[0];

  return (
    <section id="modules" className="alter-section" style={{ scrollMarginTop: 84, overflowX: 'clip' }}>
      <div
        ref={ref}
        className={`alter-container alter-reveal ${isVisible ? 'is-visible' : ''}`}
      >
        {/* Titre centré façon Notion */}
        <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 36px' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--alter-orange)', letterSpacing: '0.08em', marginBottom: 10 }}>
            CATALOGUE MODULAIRE
          </div>
          <h2
            style={{
              fontSize: 'clamp(30px, 4.5vw, 48px)',
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: '-0.035em',
            }}
          >
            17 applications. Un seul écosystème.
          </h2>
        </div>

        {/* Scène orbitale centrale */}
        <div
          style={{
            position: 'relative',
            maxWidth: 680,
            height: 540,
            margin: '0 auto 44px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Anneau orbital subtil */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              width: 480,
              height: 480,
              maxWidth: '90vw',
              maxHeight: '90vw',
              borderRadius: '50%',
              border: '1px dashed var(--alter-border-strong)',
              opacity: 0.7,
              pointerEvents: 'none',
            }}
          />

          {/* Piste rotative des icônes */}
          <div
            style={{
              position: 'absolute',
              width: 480,
              height: 480,
              maxWidth: '90vw',
              maxHeight: '90vw',
              animation: 'alterOrbit 48s linear infinite',
              animationPlayState: isPaused ? 'paused' : 'running',
              pointerEvents: 'none',
            }}
          >
            {ORBIT_MODULES.map((mod, idx) => {
              const angle = (idx / ORBIT_MODULES.length) * 360;
              const isSelected = mod.id === selectedModule.id;
              return (
                <div
                  key={mod.id}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 0,
                    height: 0,
                    transform: `rotate(${angle}deg) translateY(-236px) rotate(-${angle}deg)`,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      marginLeft: -24,
                      marginTop: -24,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      animation: 'alterCounterOrbit 48s linear infinite',
                      animationPlayState: isPaused ? 'paused' : 'running',
                      pointerEvents: 'auto',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedId(mod.id)}
                      title={mod.name}
                      aria-label={mod.name}
                      style={{
                        background: 'none',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer',
                        transform: isSelected ? 'scale(1.14)' : 'scale(1)',
                        transition: 'transform 0.2s ease',
                      }}
                    >
                      <AlterWiiAppIcon
                        appId={mod.id}
                        iconSrc={mod.icon}
                        size={48}
                        isSelected={isSelected}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Carte centrale de l'espace ALTER (inspirée de la carte Notion au centre) */}
          <div
            key={selectedModule.id}
            className="alter-card"
            style={{
              position: 'relative',
              zIndex: 10,
              width: 'min(320px, 84vw)',
              overflow: 'hidden',
              boxShadow: 'var(--alter-shadow-lg)',
              animation: 'slideTabContent 0.24s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Bandeau supérieur coloré façon Notion */}
            <div
              style={{
                height: 62,
                padding: '0 18px',
                background: 'linear-gradient(135deg, #FF6B00 0%, #EA580C 60%, #1c1917 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: '#ffffff',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <AlterLogoA size={18} />
                <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.08em' }}>
                  ALTER WORKSPACE
                </span>
              </div>
              <span
                style={{
                  fontSize: 10.5,
                  fontWeight: 700,
                  padding: '3px 8px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                }}
              >
                {selectedModule.categoryLabel}
              </span>
            </div>

            <div style={{ padding: '18px 20px 20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                <AlterWiiAppIcon appId={selectedModule.id} iconSrc={selectedModule.icon} size={44} isSelected />
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 800, letterSpacing: '-0.02em' }}>
                    {selectedModule.name}
                  </h3>
                  <div style={{ fontSize: 12, color: 'var(--alter-orange)', fontWeight: 600 }}>
                    Module actif
                  </div>
                </div>
              </div>

              <p style={{ fontSize: 13, lineHeight: 1.55, color: 'var(--alter-text-secondary)', marginBottom: 14 }}>
                {selectedModule.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 16 }}>
                {selectedModule.connectedTo.map((target) => (
                  <span
                    key={target}
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '3px 9px',
                      borderRadius: 999,
                      backgroundColor: 'var(--alter-surface-subtle)',
                      border: '1px solid var(--alter-border)',
                      color: 'var(--alter-text-secondary)',
                    }}
                  >
                    ↔ {target}
                  </span>
                ))}
              </div>

              <button
                type="button"
                onClick={onRequestModuleDemo}
                className="alter-btn-primary"
                style={{ width: '100%', height: 38, fontSize: 12.5 }}
              >
                Tester {selectedModule.name}
              </button>
            </div>
          </div>

          {/* Bouton discret pause/reprise de l'orbite (comme en bas à droite chez Notion) */}
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Reprendre la rotation' : 'Mettre en pause la rotation'}
            title={isPaused ? 'Reprendre la rotation' : 'Pause'}
            style={{
              position: 'absolute',
              right: 8,
              bottom: 8,
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--alter-border)',
              backgroundColor: 'var(--alter-surface)',
              color: 'var(--alter-text-secondary)',
              fontSize: 11,
              fontWeight: 800,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {isPaused ? '▶' : '❚❚'}
          </button>
        </div>

        {/* Sélecteur rapide pour les 17 modules (accessibilité + découverte complète) */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: 6,
            marginBottom: 42,
          }}
        >
          {ALTER_MODULES.map((mod) => {
            const active = mod.id === selectedModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setSelectedId(mod.id)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: active ? '1px solid var(--alter-orange)' : '1px solid var(--alter-border)',
                  backgroundColor: active ? 'var(--alter-orange-soft)' : 'var(--alter-surface)',
                  color: active ? 'var(--alter-orange)' : 'var(--alter-text-secondary)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {mod.name}
              </button>
            );
          })}
        </div>

        {/* 3 colonnes explicatives façon Notion sous l'orbite */}
        <div className="alter-grid-3">
          <div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 6 }}>
              Activez à la carte
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
              Démarrez avec vos modules essentiels (CRM, devis, facturation) et ajoutez les autres briques au rythme de votre croissance.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 6 }}>
              Une base unique partagée
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
              Chaque application lit le même référentiel client, les mêmes prix et les mêmes stocks, sans export CSV ni double saisie.
            </p>
          </div>
          <div>
            <h3 style={{ fontSize: 15.5, fontWeight: 700, marginBottom: 6 }}>
              Accès adaptés à chaque équipe
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.6, color: 'var(--alter-text-secondary)' }}>
              Chaque collaborateur ne voit sur son bureau que les applications et les données prévues pour son métier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
