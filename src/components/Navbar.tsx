import React, { useEffect, useRef, useState } from 'react';
import { RESSOURCES_DROPDOWN, type PageId } from '../data/navigationData';
import { AlterLogoA } from './AlterLogoA';

interface NavbarProps {
  currentPage: PageId;
  isDark: boolean;
  onNavigate: (page: PageId) => void;
  onToggleTheme: () => void;
  onOpenDemo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  isDark,
  onNavigate,
  onToggleTheme,
  onOpenDemo,
}) => {
  const [ressourcesOpen, setRessourcesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setRessourcesOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRessourcesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  const goTo = (page: PageId) => {
    setRessourcesOpen(false);
    setMobileOpen(false);
    onNavigate(page);
  };

  const navBtnStyle = (active: boolean): React.CSSProperties => ({
    padding: '7px 11px',
    borderRadius: 8,
    border: 'none',
    backgroundColor: active ? 'var(--alter-surface-subtle)' : 'transparent',
    color: active ? 'var(--alter-text-primary)' : 'var(--alter-text-secondary)',
    fontSize: 13.5,
    fontWeight: active ? 700 : 500,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background-color 0.15s ease, color 0.15s ease',
  });

  return (
    <header
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 60,
        backgroundColor: 'var(--alter-nav-bg)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--alter-border)',
      }}
    >
      <nav
        aria-label="Navigation principale"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          height: 60,
          padding: '0 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          position: 'relative',
        }}
      >
        {/* Logo à gauche */}
        <button
          type="button"
          onClick={() => goTo('home')}
          aria-label="Retour à l’accueil ALTER"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            flexShrink: 0,
          }}
        >
          <AlterLogoA size={22} />
          <span
            style={{
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '0.12em',
              color: 'var(--alter-text-primary)',
            }}
          >
            ALTER
          </span>
        </button>

        {/* Bloc droit : tous les liens + Thème + Essayer ALTER gratuitement */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div className="alter-nav-links" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <button type="button" onClick={() => goTo('produit')} style={navBtnStyle(currentPage === 'produit')}>
              Produit
            </button>
            <button type="button" onClick={() => goTo('aide')} style={navBtnStyle(currentPage === 'aide')}>
              Aide
            </button>
            <button type="button" onClick={() => goTo('enterprise')} style={navBtnStyle(currentPage === 'enterprise')}>
              Enterprise
            </button>
            <button
              type="button"
              onClick={() => setRessourcesOpen((o) => !o)}
              aria-expanded={ressourcesOpen}
              style={{
                ...navBtnStyle(ressourcesOpen || currentPage.startsWith('ressources-')),
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <span>Ressources</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                style={{
                  transform: ressourcesOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.16s ease',
                }}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <button type="button" onClick={() => goTo('tarifs')} style={navBtnStyle(currentPage === 'tarifs')}>
              Tarifs
            </button>
            <button type="button" onClick={onOpenDemo} style={navBtnStyle(false)}>
              Demander une démo
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            title={isDark ? 'Mode clair' : 'Mode sombre'}
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--alter-border)',
              backgroundColor: 'transparent',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--alter-text-secondary)',
            }}
          >
            {isDark ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenDemo}
            className="alter-btn-primary alter-nav-cta"
            style={{ height: 36, padding: '0 16px', fontSize: 13, boxShadow: 'none' }}
          >
            Essayer ALTER gratuitement
          </button>

          <button
            type="button"
            className="alter-nav-mobile-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              border: '1px solid var(--alter-border)',
              backgroundColor: 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--alter-text-primary)',
            }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {mobileOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {/* Menu déroulant Ressources (inspiré de l'image Notion) */}
      {ressourcesOpen && (
        <div
          style={{
            position: 'absolute',
            top: 66,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(920px, calc(100vw - 32px))',
            borderRadius: 18,
            backgroundColor: 'var(--alter-surface)',
            border: '1px solid var(--alter-border)',
            boxShadow: 'var(--alter-shadow-lg)',
            padding: '26px 28px 20px',
            animation: 'fadeIn 0.14s ease',
          }}
        >
          <div className="alter-grid-3" style={{ gap: 28, marginBottom: 22 }}>
            {/* Colonne 1 : ALTER pour */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--alter-text-muted)', marginBottom: 12 }}>
                ALTER pour
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {RESSOURCES_DROPDOWN.audience.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => goTo(item.page)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      fontSize: 17,
                      fontWeight: 700,
                      color: 'var(--alter-text-primary)',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Colonne 2 : Découvrir */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--alter-text-muted)', marginBottom: 12 }}>
                Découvrir
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {RESSOURCES_DROPDOWN.discover.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => goTo(item.page)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      fontSize: 14,
                      fontWeight: 500,
                      color: 'var(--alter-text-secondary)',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Colonne 3 : Apprendre */}
            <div>
              <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--alter-text-muted)', marginBottom: 12 }}>
                Apprendre
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                {RESSOURCES_DROPDOWN.learn.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => goTo(item.page)}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      textAlign: 'left',
                      fontSize: 14,
                      fontWeight: 500,
                      color: 'var(--alter-text-secondary)',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Barre inférieure du menu déroulant */}
          <div
            style={{
              paddingTop: 16,
              borderTop: '1px solid var(--alter-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              fontSize: 13,
              color: 'var(--alter-text-secondary)',
            }}
          >
            <button
              type="button"
              onClick={() => goTo('ressources-nouveautes')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
            >
              Nouveau : Assistant IA multi-modules.{' '}
              <strong style={{ color: 'var(--alter-text-primary)' }}>Découvrir les nouveautés →</strong>
            </button>
            <button
              type="button"
              onClick={() => goTo('produit')}
              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}
            >
              Découvrir la suite complète{' '}
              <strong style={{ color: 'var(--alter-text-primary)' }}>ALTER →</strong>
            </button>
          </div>
        </div>
      )}

      {/* Menu mobile */}
      {mobileOpen && (
        <div
          style={{
            padding: '12px 20px 18px',
            borderTop: '1px solid var(--alter-border)',
            backgroundColor: 'var(--alter-surface)',
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 6,
          }}
        >
          {[
            { label: 'Produit', page: 'produit' as PageId },
            { label: 'Aide', page: 'aide' as PageId },
            { label: 'Enterprise', page: 'enterprise' as PageId },
            { label: 'Tarifs', page: 'tarifs' as PageId },
            { label: 'Ressources', page: 'ressources-nouveautes' as PageId },
            { label: 'Témoignages', page: 'ressources-temoignages' as PageId },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => goTo(item.page)}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                border: '1px solid var(--alter-border)',
                backgroundColor: 'var(--alter-surface-subtle)',
                fontSize: 13.5,
                fontWeight: 600,
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={onOpenDemo}
            className="alter-btn-primary"
            style={{ gridColumn: '1 / -1', height: 40, fontSize: 13 }}
          >
            Essayer ALTER gratuitement
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="alter-btn-secondary"
            style={{ gridColumn: '1 / -1', height: 40, fontSize: 13 }}
          >
            Demander une démo
          </button>
        </div>
      )}
    </header>
  );
};
