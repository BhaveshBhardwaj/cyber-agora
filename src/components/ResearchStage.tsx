import React, { useState } from 'react';
import { Microscope, CheckCircle2, AlertTriangle, Play, Sparkles, BookOpen, X } from 'lucide-react';
import type { Agent, ResearchDossier } from '../types/debate';

interface ResearchStageProps {
  agents: Agent[];
  dossiers: Record<string, ResearchDossier>;
  isResearching: boolean;
  activeResearchAgentId: string | null;
  onStartResearch: () => void;
  canStart: boolean;
}

export const ResearchStage: React.FC<ResearchStageProps> = ({
  agents,
  dossiers,
  isResearching,
  activeResearchAgentId,
  onStartResearch,
  canStart,
}) => {
  const [selectedDossierAgent, setSelectedDossierAgent] = useState<Agent | null>(null);

  const completedCount = Object.values(dossiers).filter((d) => d.status === 'completed').length;
  const allCompleted = agents.length > 0 && completedCount === agents.length;

  const selectedDossier = selectedDossierAgent ? dossiers[selectedDossierAgent.id] : null;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px',
        background: 'linear-gradient(180deg, rgba(16, 20, 32, 0.95) 0%, rgba(10, 12, 18, 0.98) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '20px',
        paddingBottom: '16px',
        borderBottom: '1px solid var(--border-subtle)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'rgba(99, 102, 241, 0.2)',
            border: '1px solid #6366f1',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Microscope size={20} color="#818cf8" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
              Autonomous Research Laboratory
            </h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Each agent conducts individual empirical research, stress-tests mechanisms, and drafts an executive brief.
            </p>
          </div>
        </div>

        {/* Action Button & Progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={{
            fontSize: '0.78rem',
            fontFamily: 'var(--font-mono)',
            padding: '4px 10px',
            borderRadius: '999px',
            background: allCompleted ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.06)',
            color: allCompleted ? '#34d399' : 'var(--text-secondary)',
            border: allCompleted ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid var(--border-subtle)',
          }}>
            {completedCount} / {agents.length} DOSSIERS COMPLETED
          </span>

          <button
            id="btn-launch-research"
            className="btn btn-primary btn-sm"
            onClick={onStartResearch}
            disabled={isResearching || !canStart}
            style={{ padding: '8px 18px', fontSize: '0.88rem' }}
          >
            {isResearching ? (
              <>
                <Microscope size={15} className="animate-spin" />
                <span>Agents Researching...</span>
              </>
            ) : allCompleted ? (
              <>
                <Sparkles size={15} />
                <span>Re-Run Research</span>
              </>
            ) : (
              <>
                <Play size={15} fill="currentColor" />
                <span>Launch Autonomous Research</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Agents Research Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
        gap: '16px',
      }}>
        {agents.map((agent) => {
          const dossier = dossiers[agent.id];
          const isCurrentlyActive = activeResearchAgentId === agent.id;

          return (
            <div
              key={agent.id}
              style={{
                borderRadius: 'var(--radius-md)',
                background: isCurrentlyActive
                  ? 'rgba(99, 102, 241, 0.12)'
                  : 'var(--bg-surface-raised)',
                border: `1px solid ${isCurrentlyActive ? '#6366f1' : dossier ? agent.color + '55' : 'var(--border-subtle)'}`,
                padding: '18px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                position: 'relative',
                boxShadow: isCurrentlyActive ? `0 0 25px ${agent.color}33` : 'none',
              }}
            >
              {/* Agent Title & Status */}
              <div>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: `linear-gradient(135deg, ${agent.color}22, ${agent.color}55)`,
                        border: `1px solid ${agent.color}88`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.3rem',
                      }}
                    >
                      {agent.avatar}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#ffffff' }}>
                        {agent.name}
                      </h4>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                        {agent.persona.split('&')[0]}
                      </span>
                    </div>
                  </div>

                  {/* Status Indicator */}
                  <div>
                    {isCurrentlyActive ? (
                      <span style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(99, 102, 241, 0.25)',
                        color: '#818cf8',
                        border: '1px solid #6366f1',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}>
                        <Microscope size={12} className="animate-spin" />
                        RESEARCHING...
                      </span>
                    ) : dossier ? (
                      <span style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(16, 185, 129, 0.15)',
                        color: '#34d399',
                        border: '1px solid rgba(16, 185, 129, 0.3)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}>
                        <CheckCircle2 size={12} />
                        FEASIBILITY {dossier.feasibilityScoreEst}%
                      </span>
                    ) : (
                      <span style={{
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(255, 255, 255, 0.05)',
                        color: 'var(--text-muted)',
                      }}>
                        PENDING
                      </span>
                    )}
                  </div>
                </div>

                {/* Assigned Idea Title */}
                <div style={{
                  marginTop: '12px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderLeft: `3px solid ${agent.color}`,
                }}>
                  <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    Assigned Idea / Pitch
                  </span>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: '#f8fafc', marginTop: '2px', lineHeight: 1.35 }}>
                    "{agent.idea || 'Independent Formulation'}"
                  </div>
                </div>

                {/* Research Highlights Preview if completed */}
                {dossier && (
                  <div style={{ marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', lineHeight: 1.45 }}>
                      <strong>Hypothesis:</strong> {dossier.coreHypothesis}
                    </div>

                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {dossier.mechanisms.slice(0, 2).map((m, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '0.7rem',
                            background: 'rgba(255, 255, 255, 0.04)',
                            border: '1px solid var(--border-subtle)',
                            borderRadius: '4px',
                            padding: '2px 6px',
                            color: '#94a3b8',
                          }}
                        >
                          ⚙️ {m.slice(0, 45)}...
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Inspect Button */}
              {dossier && (
                <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <button
                    onClick={() => setSelectedDossierAgent(agent)}
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', fontSize: '0.78rem', padding: '6px' }}
                  >
                    <BookOpen size={13} />
                    <span>Inspect Full Research Dossier</span>
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Dossier Inspection Modal */}
      {selectedDossierAgent && selectedDossier && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 110,
          padding: '20px',
        }}>
          <div
            className="glass-panel modal-animate"
            style={{
              width: '100%',
              maxWidth: '680px',
              maxHeight: '90vh',
              overflowY: 'auto',
              padding: '28px',
              border: `1px solid ${selectedDossierAgent.color}`,
              background: 'rgba(14, 17, 26, 0.98)',
            }}
          >
            {/* Modal Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.8rem' }}>{selectedDossierAgent.avatar}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>{selectedDossierAgent.name}'s Research Dossier</h3>
                    <span style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#34d399',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                    }}>
                      Feasibility: {selectedDossier.feasibilityScoreEst}/100
                    </span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Proposal: "{selectedDossier.ideaTitle}"
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedDossierAgent(null)}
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

            {/* Dossier Content */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.88rem' }}>
              {/* Executive Pitch */}
              <div style={{
                padding: '14px',
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.12)',
                borderLeft: `4px solid ${selectedDossierAgent.color}`,
              }}>
                <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', color: '#818cf8', fontWeight: 700 }}>
                  Executive Pitch
                </span>
                <p style={{ fontSize: '0.92rem', color: '#ffffff', marginTop: '4px', fontStyle: 'italic', lineHeight: 1.5 }}>
                  {selectedDossier.executivePitch}
                </p>
              </div>

              {/* Core Hypothesis */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '4px' }}>
                  🔍 Core Scientific / Strategic Hypothesis:
                </strong>
                <p style={{ color: '#cbd5e1', lineHeight: 1.5 }}>
                  {selectedDossier.coreHypothesis}
                </p>
              </div>

              {/* Architectural Mechanisms */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '6px' }}>
                  ⚙️ Concrete Mechanisms & Layers:
                </strong>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', color: '#cbd5e1' }}>
                  {selectedDossier.mechanisms.map((mech, idx) => (
                    <li key={idx}>{mech}</li>
                  ))}
                </ul>
              </div>

              {/* Empirical Precedents */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '6px' }}>
                  📊 Empirical Benchmarks & Precedents:
                </strong>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '6px', color: '#94a3b8' }}>
                  {selectedDossier.empiricalPrecedents.map((prec, idx) => (
                    <li key={idx}>{prec}</li>
                  ))}
                </ul>
              </div>

              {/* Bottlenecks & Mitigation */}
              <div style={{
                padding: '14px',
                borderRadius: '8px',
                background: 'rgba(244, 63, 94, 0.08)',
                border: '1px solid rgba(244, 63, 94, 0.25)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fb7185', marginBottom: '6px', fontWeight: 700 }}>
                  <AlertTriangle size={15} />
                  <span>Identified Bottlenecks & Proactive Counter-Measures</span>
                </div>
                <ul style={{ paddingLeft: '20px', marginBottom: '8px', color: '#fda4af', fontSize: '0.82rem' }}>
                  {selectedDossier.bottlenecks.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <p style={{ fontSize: '0.82rem', color: '#cbd5e1', borderTop: '1px solid rgba(255, 255, 255, 0.06)', paddingTop: '6px' }}>
                  <strong>Mitigation Strategy:</strong> {selectedDossier.counterMeasure}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px' }}>
              <button
                className="btn btn-secondary"
                onClick={() => setSelectedDossierAgent(null)}
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
