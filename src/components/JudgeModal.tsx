import React, { useState, useEffect } from 'react';
import { X, Sliders, Check } from 'lucide-react';
import type { Judge, JudgeRubricWeights } from '../types/debate';
import { PRESET_JUDGES } from '../data/presets';

interface JudgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentJudge: Judge;
  onSaveJudge: (updatedJudge: Judge) => void;
}

const AVATAR_OPTIONS = ['💻', '⚡', '🛡️', '🧠', '🔬', '⚙️', '🤖', '🛰️', '💎', '⚖️'];

export const JudgeModal: React.FC<JudgeModalProps> = ({
  isOpen,
  onClose,
  currentJudge,
  onSaveJudge,
}) => {
  const [name, setName] = useState(currentJudge.name);
  const [title, setTitle] = useState(currentJudge.title);
  const [avatar, setAvatar] = useState(currentJudge.avatar);
  const [persona, setPersona] = useState(currentJudge.persona);
  const [philosophy, setPhilosophy] = useState(currentJudge.philosophy);
  const [weights, setWeights] = useState<JudgeRubricWeights>(currentJudge.rubricWeights);

  useEffect(() => {
    setName(currentJudge.name);
    setTitle(currentJudge.title);
    setAvatar(currentJudge.avatar);
    setPersona(currentJudge.persona);
    setPhilosophy(currentJudge.philosophy);
    setWeights(currentJudge.rubricWeights);
  }, [currentJudge, isOpen]);

  // Escape key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalWeight =
    weights.factualAccuracy +
    weights.ideaViability +
    weights.disproofEffectiveness +
    weights.resilienceToDisproof || 1;

  const getPercent = (val: number) => Math.round((val / totalWeight) * 100);

  const handleApplyPreset = (preset: Judge) => {
    setName(preset.name);
    setTitle(preset.title);
    setAvatar(preset.avatar);
    setPersona(preset.persona);
    setPhilosophy(preset.philosophy);
    setWeights({ ...preset.rubricWeights });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Judge = {
      ...currentJudge,
      name: name.trim() || 'Technical Arbiter',
      title: title.trim() || 'Chief Systems Judge',
      avatar,
      persona: persona.trim(),
      philosophy: philosophy.trim(),
      rubricWeights: weights,
      isCustom: true,
    };
    onSaveJudge(updated);
    onClose();
  };

  return (
    <div
      id="judge-modal-backdrop"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.85)',
        backdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '20px',
      }}
    >
      <div
        className="glass-panel modal-animate"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          borderRadius: '16px',
          border: '1px solid rgba(245, 158, 11, 0.4)',
          background: '#0e111a',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px rgba(245, 158, 11, 0.2)',
          position: 'relative',
        }}
      >
        {/* Sticky Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          background: 'rgba(21, 26, 38, 0.98)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'rgba(245, 158, 11, 0.15)',
              border: '1px solid #f59e0b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
            }}>
              ⚖️
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff' }}>
                Configure Technical Arbiter Attributes
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Customize the presiding judge's technical persona, evaluation rules, and rubric weights.
              </p>
            </div>
          </div>

          <button
            id="btn-close-judge-modal"
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.18s ease',
            }}
            title="Close (Esc)"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form
          onSubmit={handleSubmit}
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
          }}
        >
          {/* Quick Preset Pickers */}
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
              Load Technical Preset Archetypes:
            </span>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {PRESET_JUDGES.map((pj) => (
                <button
                  key={pj.id}
                  type="button"
                  onClick={() => handleApplyPreset(pj)}
                  className="btn btn-secondary btn-sm"
                  style={{
                    padding: '4px 10px',
                    fontSize: '0.75rem',
                    border: currentJudge.id === pj.id ? '1px solid #f59e0b' : undefined,
                  }}
                >
                  <span>{pj.avatar}</span>
                  <span>{pj.name.split(' ')[0]} ({pj.title.split(' ')[1]})</span>
                </button>
              ))}
            </div>
          </div>

          {/* Name & Title */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: '#fbbf24', fontWeight: 700, marginBottom: '6px' }}>
                Arbiter Name
              </label>
              <input
                id="judge-name-input"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Dr. Linus Vance"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'white',
                  fontSize: '0.9rem',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Technical Title & Domain
              </label>
              <input
                id="judge-title-input"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Principal Distributed Systems Arbiter"
                style={{
                  width: '100%',
                  padding: '10px 12px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'white',
                  fontSize: '0.85rem',
                }}
              />
            </div>
          </div>

          {/* Avatar Picker */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Avatar Icon
            </label>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {AVATAR_OPTIONS.map((av) => (
                <button
                  key={av}
                  type="button"
                  onClick={() => setAvatar(av)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    background: avatar === av ? 'rgba(245, 158, 11, 0.25)' : 'rgba(255, 255, 255, 0.04)',
                    border: avatar === av ? '1px solid #f59e0b' : '1px solid var(--border-subtle)',
                    fontSize: '1.3rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  {av}
                </button>
              ))}
            </div>
          </div>

          {/* Technical Persona */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#7dd3fc', fontWeight: 700, marginBottom: '6px' }}>
              Technical Persona & Credentials
            </label>
            <textarea
              id="judge-persona-input"
              rows={2}
              value={persona}
              onChange={(e) => setPersona(e.target.value)}
              placeholder="e.g., Ex-Staff Distributed Infrastructure Architect & High-Throughput Kernel Auditor..."
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: 'var(--radius-sm)',
                color: '#e2e8f0',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-body)',
                resize: 'vertical',
                lineHeight: 1.4,
              }}
            />
          </div>

          {/* Evaluation Philosophy & Rules */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#f59e0b', fontWeight: 700, marginBottom: '6px' }}>
              Evaluation Philosophy & Disproof Rules (Prompt Grounding)
            </label>
            <textarea
              id="judge-philosophy-input"
              rows={3}
              value={philosophy}
              onChange={(e) => setPhilosophy(e.target.value)}
              placeholder="How the judge evaluates proposals: e.g., Production benchmarks and mathematical complexity limits override theoretical claims. Any proposal that violates thermodynamic or memory bandwidth constraints must be disqualified..."
              style={{
                width: '100%',
                padding: '10px 12px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                borderRadius: 'var(--radius-sm)',
                color: '#f8fafc',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-body)',
                resize: 'vertical',
                lineHeight: 1.45,
              }}
            />
          </div>

          {/* Interactive Rubric Sliders */}
          <div style={{
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(255, 255, 255, 0.02)',
            border: '1px solid var(--border-subtle)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sliders size={16} color="#f59e0b" />
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Scoring Rubric Weight Allocation</h4>
              </div>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                Normalized Total: 100%
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Factual Accuracy */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                  <span style={{ color: '#38bdf8' }}>Factual & Empirical Accuracy</span>
                  <strong>{getPercent(weights.factualAccuracy)}% ({weights.factualAccuracy} pts)</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={weights.factualAccuracy}
                  onChange={(e) => setWeights({ ...weights, factualAccuracy: Number(e.target.value) })}
                  style={{ width: '100%', accentColor: '#38bdf8' }}
                />
              </div>

              {/* Real-World Viability */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                  <span style={{ color: '#10b981' }}>Real-World Architecture & Scalability</span>
                  <strong>{getPercent(weights.ideaViability)}% ({weights.ideaViability} pts)</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={weights.ideaViability}
                  onChange={(e) => setWeights({ ...weights, ideaViability: Number(e.target.value) })}
                  style={{ width: '100%', accentColor: '#10b981' }}
                />
              </div>

              {/* Disproof Effectiveness */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                  <span style={{ color: '#a855f7' }}>Disproof of Rival Technical Flaws</span>
                  <strong>{getPercent(weights.disproofEffectiveness)}% ({weights.disproofEffectiveness} pts)</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={weights.disproofEffectiveness}
                  onChange={(e) => setWeights({ ...weights, disproofEffectiveness: Number(e.target.value) })}
                  style={{ width: '100%', accentColor: '#a855f7' }}
                />
              </div>

              {/* Resilience to Disproof */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                  <span style={{ color: '#f59e0b' }}>Fault Tolerance & Resilience to Attacks</span>
                  <strong>{getPercent(weights.resilienceToDisproof)}% ({weights.resilienceToDisproof} pts)</strong>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={weights.resilienceToDisproof}
                  onChange={(e) => setWeights({ ...weights, resilienceToDisproof: Number(e.target.value) })}
                  style={{ width: '100%', accentColor: '#f59e0b' }}
                />
              </div>
            </div>
          </div>

          {/* Sticky Footer Actions */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
            paddingTop: '10px',
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="btn-save-judge-attributes"
              type="submit"
              className="btn btn-primary"
            >
              <Check size={16} />
              <span>Apply Judge Attributes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
