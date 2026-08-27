import React from 'react';
import { Plus, UserPlus, Trash2, Edit2, Lightbulb, Database, Sparkles } from 'lucide-react';
import type { Agent } from '../types/debate';
import { PRESET_AGENTS } from '../data/presets';

interface AgentRosterProps {
  agents: Agent[];
  onAddCustom: () => void;
  onEditAgent: (agent: Agent) => void;
  onRemoveAgent: (id: string) => void;
  onAddPreset: (agent: Agent) => void;
  onUpdateAgentIdea: (agentId: string, idea: string) => void;
  onUpdateAgentFacts: (agentId: string, factualContext: string) => void;
  onAutoBrainstorm?: () => void;
  isDebateActive: boolean;
}

export const AgentRoster: React.FC<AgentRosterProps> = ({
  agents,
  onAddCustom,
  onEditAgent,
  onRemoveAgent,
  onAddPreset,
  onUpdateAgentIdea,
  onUpdateAgentFacts,
  onAutoBrainstorm,
  isDebateActive,
}) => {
  const unusedPresets = PRESET_AGENTS.filter(
    (p) => !agents.some((a) => a.id === p.id)
  );

  return (
    <section className="glass-panel" style={{ padding: '24px', width: '100%' }}>
      {/* Roster Header */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '20px',
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Idea Champions & Fact Dossiers</h2>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              padding: '2px 8px',
              borderRadius: '999px',
              color: '#a5b4fc',
            }}>
              {agents.length} COMPETING AGENTS
            </span>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '2px' }}>
            Each agent has an assigned idea and factual briefing. They will research, defend their idea, and attempt to disprove competitors with hard facts.
          </p>
        </div>

        {/* Action Buttons */}
        {!isDebateActive && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {onAutoBrainstorm && (
              <button
                id="btn-auto-brainstorm"
                className="btn btn-secondary btn-sm"
                onClick={onAutoBrainstorm}
                title="Populate recommended ideas & empirical facts for current challenge"
              >
                <Sparkles size={14} color="#f59e0b" />
                <span>Preset Ideas</span>
              </button>
            )}

            <button
              id="btn-create-agent"
              className="btn btn-primary btn-sm"
              onClick={onAddCustom}
            >
              <Plus size={16} />
              <span>Add Idea Champion</span>
            </button>
          </div>
        )}
      </div>

      {/* Quick Add Unused Presets */}
      {!isDebateActive && unusedPresets.length > 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '18px',
          padding: '10px 14px',
          borderRadius: 'var(--radius-sm)',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px dashed var(--border-subtle)',
        }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <UserPlus size={13} />
            Add Preset Champion:
          </span>
          {unusedPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => onAddPreset(preset)}
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 8px', fontSize: '0.75rem' }}
            >
              <span>{preset.avatar}</span>
              <span>{preset.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* Agents Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '16px',
      }}>
        {agents.map((agent) => (
          <div
            key={agent.id}
            style={{
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface-raised)',
              border: `1px solid ${agent.color}44`,
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '14px',
              transition: 'all 0.2s ease',
            }}
          >
            {/* Header: Avatar, Name, Expertise */}
            <div>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '12px',
                      background: `linear-gradient(135deg, ${agent.color}22, ${agent.color}44)`,
                      border: `1px solid ${agent.color}66`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      boxShadow: `0 0 14px ${agent.color}22`,
                    }}
                  >
                    {agent.avatar}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      {agent.name}
                    </h3>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>
                      {agent.persona}
                    </p>
                  </div>
                </div>

                {!isDebateActive && agents.length > 2 && (
                  <button
                    onClick={() => onRemoveAgent(agent.id)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      padding: '4px',
                    }}
                    title="Remove agent"
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>

              {/* Editable Proposed Idea */}
              <div style={{ marginTop: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
                  <Lightbulb size={13} color="#f59e0b" />
                  <span style={{ fontSize: '0.72rem', color: '#fbbf24', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Proposed Idea / Solution:
                  </span>
                </div>
                <textarea
                  rows={2}
                  disabled={isDebateActive}
                  value={agent.idea || ''}
                  onChange={(e) => onUpdateAgentIdea(agent.id, e.target.value)}
                  placeholder="The specific idea or technical framework this agent champions..."
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(245, 158, 11, 0.35)',
                    borderRadius: '6px',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontFamily: 'var(--font-body)',
                    resize: 'vertical',
                    lineHeight: 1.35,
                  }}
                />
              </div>

              {/* Editable Factual Context & Source Briefing */}
              <div style={{ marginTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
                  <Database size={13} color="#38bdf8" />
                  <span style={{ fontSize: '0.72rem', color: '#7dd3fc', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Factual Briefing & Empirical Data:
                  </span>
                </div>
                <textarea
                  rows={3}
                  disabled={isDebateActive}
                  value={agent.factualContext || ''}
                  onChange={(e) => onUpdateAgentFacts(agent.id, e.target.value)}
                  placeholder="Provide concrete facts, engineering metrics, formulas, or test data for this agent to cite and defend..."
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    background: 'rgba(0, 0, 0, 0.35)',
                    border: '1px solid rgba(56, 189, 248, 0.25)',
                    borderRadius: '6px',
                    color: '#cbd5e1',
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-mono)',
                    resize: 'vertical',
                    lineHeight: 1.4,
                  }}
                />
              </div>
            </div>

            {/* Bottom Edit Action */}
            {!isDebateActive && (
              <div style={{
                display: 'flex',
                justifyContent: 'flex-end',
                paddingTop: '8px',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              }}>
                <button
                  onClick={() => onEditAgent(agent)}
                  className="btn btn-secondary btn-sm"
                  style={{ padding: '4px 10px', fontSize: '0.75rem' }}
                >
                  <Edit2 size={12} />
                  <span>Configure Champion</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
