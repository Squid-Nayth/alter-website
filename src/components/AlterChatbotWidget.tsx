import React, { useEffect, useRef, useState } from 'react';
import { AlterOrbMascot } from './AlterOrbMascot';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
}

interface AlterChatbotWidgetProps {
  onOpenDemo: () => void;
}

const QUICK_QUESTIONS = [
  'Quels modules sont inclus ?',
  'Comment fonctionne le multi-tenant ?',
  'Quels sont les tarifs ?',
  'Puis-je demander une démo ?',
];

function getBotReply(question: string): string {
  const q = question.toLowerCase();
  if (q.includes('tarif') || q.includes('prix') || q.includes('coût') || q.includes('combien')) {
    return 'ALTER propose 3 formules : Starter (24 €/utilisateur/mois en annuel), Business (49 €/utilisateur/mois avec les 17 modules et multi-workspaces illimités) et Sur-mesure pour les déploiements dédiés.';
  }
  if (q.includes('module') || q.includes('app') || q.includes('crm') || q.includes('stock') || q.includes('factur')) {
    return 'La suite réunit 17 applications natives sur une base unique : CRM, Devis & Ventes, Facturation, Trésorerie, Stocks & Dépôts, Achats, Projets, RH, HelpDesk, Pilotage KPI et Assistant IA.';
  }
  if (q.includes('tenant') || q.includes('sécurit') || q.includes('rbac') || q.includes('filiale')) {
    return 'Chaque organisation ou filiale dispose de son propre workspace isolé (multi-tenant natif) avec des droits RBAC granulaires par module et par rôle. Vos données ne servent jamais à entraîner des modèles publics.';
  }
  if (q.includes('démo') || q.includes('essai') || q.includes('tester') || q.includes('gratuit')) {
    return 'Vous pouvez tester ALTER gratuitement ou réserver une session live de 20 minutes configurée pour votre secteur via le bouton « Demander une démo » ci-dessous.';
  }
  return 'ALTER centralise votre CRM, votre facturation, vos stocks, vos projets et votre support client dans un seul bureau modulaire. Souhaitez-vous connaître nos 17 modules, nos tarifs ou réserver une démo ?';
}

export const AlterChatbotWidget: React.FC<AlterChatbotWidgetProps> = ({ onOpenDemo }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: 'Bonjour ! Je suis l’assistant ALTER. Posez-moi une question sur nos modules, nos tarifs ou l’architecture.',
    },
  ]);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [isOpen, messages, isTyping]);

  const sendQuestion = (rawText: string) => {
    const text = rawText.trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: getBotReply(text),
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 320);
  };

  return (
    <div
      style={{
        position: 'fixed',
        right: 22,
        bottom: 22,
        zIndex: 90,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 12,
      }}
    >
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistant ALTER"
          className="alter-card liquid-glass"
          style={{
            width: 'min(360px, calc(100vw - 32px))',
            borderRadius: 22,
            boxShadow: 'var(--alter-shadow-lg)',
            overflow: 'hidden',
            animation: 'fadeInUp 0.18s ease',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* En-tête */}
          <div
            style={{
              padding: '14px 16px',
              borderBottom: '1px solid var(--alter-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlterOrbMascot size={32} mood={isTyping ? 'talking' : 'idle'} />
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--alter-text-primary)' }}>
                  Assistant ALTER
                </div>
                <div style={{ fontSize: 11, color: 'var(--alter-orange)', fontWeight: 600 }}>
                  ● En ligne
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Fermer l’assistant"
              style={{
                width: 28,
                height: 28,
                borderRadius: '50%',
                border: '1px solid var(--alter-border)',
                backgroundColor: 'transparent',
                color: 'var(--alter-text-muted)',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              ✕
            </button>
          </div>

          {/* Fil de messages */}
          <div
            ref={listRef}
            style={{
              padding: 14,
              maxHeight: 280,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '86%',
                  padding: '9px 12px',
                  borderRadius: 14,
                  fontSize: 13,
                  lineHeight: 1.5,
                  backgroundColor:
                    msg.sender === 'user' ? 'var(--alter-orange)' : 'var(--alter-surface-subtle)',
                  color: msg.sender === 'user' ? '#ffffff' : 'var(--alter-text-primary)',
                  border: msg.sender === 'user' ? 'none' : '1px solid var(--alter-border)',
                }}
              >
                {msg.text}
              </div>
            ))}

            {isTyping && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  padding: '9px 14px',
                  borderRadius: 14,
                  backgroundColor: 'var(--alter-surface-subtle)',
                  border: '1px solid var(--alter-border)',
                  display: 'inline-flex',
                  gap: 4,
                }}
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: '50%',
                      backgroundColor: 'var(--alter-orange)',
                      animation: `typingDot 1s infinite ${dot * 0.15}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Suggestions rapides */}
          <div
            style={{
              padding: '0 14px 10px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 6,
            }}
          >
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendQuestion(q)}
                style={{
                  padding: '5px 10px',
                  borderRadius: 999,
                  border: '1px solid var(--alter-border)',
                  backgroundColor: 'var(--alter-surface-subtle)',
                  color: 'var(--alter-text-secondary)',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Zone de saisie + CTA démo */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendQuestion(input);
            }}
            style={{
              padding: '10px 12px 12px',
              borderTop: '1px solid var(--alter-border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <input
                type="text"
                placeholder="Poser une question…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                style={{
                  flex: 1,
                  height: 36,
                  borderRadius: 999,
                  padding: '0 13px',
                  fontSize: 12.5,
                  backgroundColor: 'var(--alter-surface-subtle)',
                  border: '1px solid var(--alter-border)',
                  outline: 'none',
                }}
              />
              <button
                type="submit"
                className="alter-btn-primary"
                style={{ height: 36, padding: '0 14px', fontSize: 12.5 }}
              >
                Envoyer
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                onOpenDemo();
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                fontSize: 11.5,
                fontWeight: 600,
                color: 'var(--alter-orange)',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              Demander une démo personnalisée →
            </button>
          </form>
        </div>
      )}

      {/* Mascotte orbe ALTER flottante (sans conteneur circulaire) */}
      <button
        type="button"
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? 'Fermer le chatbot ALTER' : 'Ouvrir le chatbot ALTER'}
        style={{
          background: 'none',
          border: 'none',
          padding: 0,
          cursor: 'pointer',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
      >
        <AlterOrbMascot size={56} mood={isOpen ? 'happy' : 'idle'} />
      </button>
    </div>
  );
};
