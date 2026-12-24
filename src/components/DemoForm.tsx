import React, { useEffect, useState } from 'react';

const PLAN_LABELS: Record<string, string> = {
  starter: 'Starter',
  growth: 'Business',
  enterprise: 'Sur-mesure',
};

interface DemoFormProps {
  initialPlan?: string;
  onSuccessClose?: () => void;
}

export const DemoForm: React.FC<DemoFormProps> = ({ initialPlan = 'growth', onSuccessClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [plan, setPlan] = useState(initialPlan);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(initialPlan);
  }, [initialPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        style={{
          padding: '24px 16px',
          borderRadius: 14,
          backgroundColor: 'var(--alter-surface-subtle)',
          border: '1px solid var(--alter-border)',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            backgroundColor: 'var(--alter-orange)',
            color: '#ffffff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            fontWeight: 700,
          }}
        >
          ✓
        </div>
        <h4 style={{ fontSize: 16, fontWeight: 700 }}>Demande enregistrée</h4>
        <p style={{ fontSize: 13.5, color: 'var(--alter-text-secondary)', lineHeight: 1.55 }}>
          Merci <strong>{fullName}</strong>. Nous revenons vers vous à <strong>{email}</strong> avec un espace de démo{' '}
          <strong>{PLAN_LABELS[plan] || 'Business'}</strong>.
        </p>
        <button
          type="button"
          className="alter-btn-secondary"
          style={{ height: 38, padding: '0 16px', fontSize: 13 }}
          onClick={() => {
            setSubmitted(false);
            onSuccessClose?.();
          }}
        >
          Fermer
        </button>
      </div>
    );
  }

  const inputStyle: React.CSSProperties = {
    width: '100%',
    height: 42,
    borderRadius: 10,
    padding: '0 12px',
    fontSize: 13.5,
    backgroundColor: 'var(--alter-surface-subtle)',
    border: '1px solid var(--alter-border)',
    outline: 'none',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: 12,
    fontWeight: 600,
    color: 'var(--alter-text-secondary)',
    marginBottom: 6,
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div>
        <label htmlFor="demo-name" style={labelStyle}>
          Nom complet
        </label>
        <input
          id="demo-name"
          type="text"
          required
          placeholder="Camille Laurent"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div>
        <label htmlFor="demo-email" style={labelStyle}>
          Email professionnel
        </label>
        <input
          id="demo-email"
          type="email"
          required
          placeholder="camille@entreprise.fr"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />
      </div>

      <div className="alter-grid-2" style={{ gap: 12 }}>
        <div>
          <label htmlFor="demo-company" style={labelStyle}>
            Entreprise
          </label>
          <input
            id="demo-company"
            type="text"
            placeholder="EVA Studio"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            style={inputStyle}
          />
        </div>

        <div>
          <label htmlFor="demo-plan" style={labelStyle}>
            Offre envisagée
          </label>
          <select
            id="demo-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            style={inputStyle}
          >
            <option value="starter">Starter (24 € / mois)</option>
            <option value="growth">Business (49 € / mois)</option>
            <option value="enterprise">Sur-mesure</option>
          </select>
        </div>
      </div>

      <button type="submit" className="alter-btn-primary" style={{ width: '100%', marginTop: 6 }}>
        Confirmer la demande de démo
      </button>
    </form>
  );
};
