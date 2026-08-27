import React, { useState, useEffect } from 'react';
import { X, UserCheck } from 'lucide-react';
import type { Agent } from '../types/debate';

interface AgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (agent: Agent) => void;
  initialAgent?: Agent | null;
}

const AVATAR_OPTIONS = ['🔥', '⚡', '💨', '🏗️', '🔬', '🧠', '⚙️', '🛡️', '🌐', '💎', '🚀', '🧪'];

const COLOR_OPTIONS = [
  '#f59e0b', // Amber
  '#38bdf8', // Sky
  '#10b981', // Emerald
  '#8b5cf6', // Purple
  '#ec4899', // Pink
  '#06b6d4', // Cyan
  '#f43f5e', // Rose
  '#84cc16', // Lime
];

export const AgentModal: React.FC<AgentModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialAgent,
}) => {
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState('🔬');
  const [color, setColor] = useState('#38bdf8');
  const [persona, setPersona] = useState('');
  const [tone, setTone] = useState('');
  const [idea, setIdea] = useState('');
  const [factualContext, setFactualContext] = useState('');

  useEffect(() => {
    if (initialAgent) {
      setName(initialAgent.name);
      setAvatar(initialAgent.avatar);
      setColor(initialAgent.color);
      setPersona(initialAgent.persona);
      setTone(initialAgent.tone);
      setIdea(initialAgent.idea || '');
      setFactualContext(initialAgent.factualContext || '');
    } else {
      setName('');
      setAvatar('🔬');
      setColor('#38bdf8');
      setPersona('');
      setTone('Empirical, data-driven, engineering first-principles');
      setIdea('');
      setFactualContext('');
    }
  }, [initialAgent, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !idea.trim()) return;

    const newAgent: Agent = {
      id: initialAgent ? initialAgent.id : `champion-${Date.now()}`,
      name: name.trim(),
      avatar,
      color,
      persona: persona.trim() || 'Domain Specialist & Systems Researcher',
      tone: tone.trim() || 'Analytical, objective, and empirical',
      idea: idea.trim(),
      factualContext: factualContext.trim() || 'Rely on first-principles physics and empirical data.',
      isCustom: true,
    };

    onSave(newAgent);
    onClose();
  };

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
          maxWidth: '580px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '28px',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          background: 'rgba(14, 18, 28, 0.98)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
              {initialAgent ? 'Configure Idea Champion' : 'Add New Idea Champion'}
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Equip this agent with their proposed solution and empirical facts to defend.
            </p>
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

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Agent Name */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
              Champion Name & Title
            </label>
            <input
              id="agent-name-input"
              type="text"
              required
              placeholder="e.g., Dr. Sarah Chen, Marcus Vance"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                background: 'var(--bg-surface-raised)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                color: 'white',
                fontSize: '0.9rem',
              }}
            />
          </div>

          {/* Avatar & Color */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Avatar Icon
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {AVATAR_OPTIONS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setAvatar(av)}
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '8px',
                      background: avatar === av ? 'rgba(56, 189, 248, 0.25)' : 'var(--bg-surface-raised)',
                      border: avatar === av ? '1px solid #38bdf8' : '1px solid var(--border-subtle)',
                      fontSize: '1.2rem',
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

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Theme Color
              </label>
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      backgroundColor: c,
                      border: color === c ? '2px solid white' : '2px solid transparent',
                      cursor: 'pointer',
                      boxShadow: color === c ? `0 0 10px ${c}` : 'none',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Proposed Idea / Solution */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#fbbf24', fontWeight: 700, marginBottom: '6px' }}>
              💡 Proposed Idea / Technical Solution
            </label>
            <input
              id="agent-idea-input"
              type="text"
              required
              placeholder="e.g., Molten-Salt Thermal Storage, Sodium-Ion Grid Arrays..."
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(245, 158, 11, 0.4)',
                borderRadius: 'var(--radius-sm)',
                color: 'white',
                fontSize: '0.9rem',
                fontWeight: 600,
              }}
            />
          </div>

          {/* Factual Context & Source Briefing */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: '#7dd3fc', fontWeight: 700, marginBottom: '6px' }}>
              📊 Factual Knowledge Briefing & Empirical Data
            </label>
            <textarea
              id="agent-context-input"
              rows={4}
              placeholder="Provide empirical facts, thermodynamic data, efficiency percentages, costs, or real-world benchmarks for this idea..."
              value={factualContext}
              onChange={(e) => setFactualContext(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 14px',
                background: 'rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: 'var(--radius-sm)',
                color: '#e2e8f0',
                fontSize: '0.84rem',
                fontFamily: 'var(--font-mono)',
                resize: 'vertical',
                lineHeight: 1.4,
              }}
            />
          </div>

          {/* Domain Persona & Tone */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Expertise Role
              </label>
              <input
                id="agent-persona-input"
                type="text"
                placeholder="e.g., Thermal Physicist"
                value={persona}
                onChange={(e) => setPersona(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  background: 'var(--bg-surface-raised)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'white',
                  fontSize: '0.85rem',
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                Speaking Tone
              </label>
              <input
                id="agent-tone-input"
                type="text"
                placeholder="e.g., Cold thermodynamic logic"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  background: 'var(--bg-surface-raised)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-sm)',
                  color: 'white',
                  fontSize: '0.85rem',
                }}
              />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="btn-save-agent"
              type="submit"
              className="btn btn-primary"
            >
              <UserCheck size={16} />
              {initialAgent ? 'Save Champion' : 'Add to Arena'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
