import React, { useEffect } from 'react';
import { AlterLogoA } from './AlterLogoA';
import { DemoForm } from './DemoForm';

interface DemoModalProps {
  isOpen: boolean;
  initialPlan?: string;
  onClose: () => void;
}

export const DemoModal: React.FC<DemoModalProps> = ({ isOpen, initialPlan, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        backgroundColor: 'rgba(6, 8, 16, 0.56)',
        backdropFilter: 'blur(6px)',
        animation: 'fadeIn 0.16s ease',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Demander une démonstration ALTER"
        className="alter-card"
        style={{
          width: '100%',
          maxWidth: 480,
          padding: 28,
          boxShadow: 'var(--alter-shadow-lg)',
          animation: 'fadeInUp 0.18s ease',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <AlterLogoA size={26} />
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700 }}>Demander une démo</h3>
              <p style={{ fontSize: 12.5, color: 'var(--alter-text-muted)' }}>
                Présentation live de 20 min · Réponse sous 24h
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              border: '1px solid var(--alter-border)',
              backgroundColor: 'transparent',
              color: 'var(--alter-text-muted)',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            ✕
          </button>
        </div>

        <DemoForm initialPlan={initialPlan} onSuccessClose={onClose} />
      </div>
    </div>
  );
};
