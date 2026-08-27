import React from 'react';
import { X, Users, Scale, Volume2, ShieldCheck, Sparkles } from 'lucide-react';

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px',
    }}>
      <div
        className="glass-panel modal-animate"
        style={{
          width: '100%',
          maxWidth: '620px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'rgba(14, 17, 26, 0.96)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.6rem' }}>🏛️</span>
            <div>
              <h3 style={{ fontSize: '1.25rem' }}>How Cyber-Agora Works</h3>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                Your guide to autonomous multi-agent debates & judicial tribunals
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.88rem', color: '#cbd5e1' }}>
          {/* Section 1 */}
          <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-raised)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Users size={16} color="#38bdf8" />
              <strong style={{ color: '#ffffff' }}>1. Infinite Debaters & Context</strong>
            </div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.5, color: '#94a3b8' }}>
              Add as many agents as you like (2, 3, 5, 8+). Pick from prebuilt thinkers (Socrates, Nova, Marcus Vance, Dr. Lin, Aurelia, Loki) or create your own with custom stances (Pro, Con, Neutral, Wildcard), speaking tones, and custom background context / dogmas.
            </p>
          </div>

          {/* Section 2 */}
          <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-raised)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Sparkles size={16} color="#8b5cf6" />
              <strong style={{ color: '#ffffff' }}>2. Structured Multi-Round Clash</strong>
            </div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.5, color: '#94a3b8' }}>
              Debates progress through structured rounds: <strong>Opening Theses</strong> (defining premises), <strong>Rebuttals & Cross-Fire</strong> (debating and naming specific rival debaters), <strong>Deep Dialectics</strong>, and <strong>Closing Arguments</strong>. You can pause, step turn-by-turn, or fast-forward anytime.
            </p>
          </div>

          {/* Section 3 */}
          <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-raised)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Scale size={16} color="#f59e0b" />
              <strong style={{ color: '#ffffff' }}>3. Impartial AI Judge & Rubric Scoring</strong>
            </div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.5, color: '#94a3b8' }}>
              Select your presiding judge (e.g. Chief Justice Sophia, Aristotle, Coach Sterling, or Nexus-9000). At the end of the debate, the Judge cross-examines every speech, scores each debater across 4 metrics (Logic, Evidence, Rebuttal, Rhetoric), delivers a detailed critique, and crowns the victor with fanfare!
            </p>
          </div>

          {/* Section 4 */}
          <div style={{ padding: '14px', borderRadius: 'var(--radius-md)', background: 'var(--bg-surface-raised)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Volume2 size={16} color="#10b981" />
              <strong style={{ color: '#ffffff' }}>4. Voice Synthesis & Dual Engine</strong>
            </div>
            <p style={{ fontSize: '0.82rem', lineHeight: 1.5, color: '#94a3b8' }}>
              Listen to the debate live using the browser's built-in Web Speech synthesis with customized pitch and timbre per agent. Runs completely out of the box with the built-in smart simulation, or connect your Google Gemini / OpenAI key in settings for live generative models.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={onClose}>
            <ShieldCheck size={16} />
            <span>Enter The Arena</span>
          </button>
        </div>
      </div>
    </div>
  );
};
