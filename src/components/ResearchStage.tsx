import React, { useState, useEffect } from 'react';
import { Microscope, CheckCircle2, AlertTriangle, Play, Sparkles, BookOpen, X, ChevronDown, ChevronUp } from 'lucide-react';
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
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const completedCount = Object.values(dossiers).filter((d) => d.status === 'completed').length;
  const allCompleted = agents.length > 0 && completedCount === agents.length;

  const selectedDossier = selectedDossierAgent ? dossiers[selectedDossierAgent.id] : null;

  // Listen for Escape key to close the dossier inspection modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDossierAgent(null);
      }
    };

    if (selectedDossierAgent) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDossierAgent]);

  return (
    <div
      className="glass-panel"
      style={{
        padding: isCollapsed ? '16px 20px' : '24px',
        background: 'linear-gradient(180deg, rgba(16, 20, 32, 0.95) 0%, rgba(10, 12, 18, 0.98) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.25)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Header Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: isCollapsed ? 0 : '20px',
        paddingBottom: isCollapsed ? 0 : '16px',
        borderBottom: isCollapsed ? 'none' : '1px solid var(--border-subtle)',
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

        {/* Action Button, Progress & Collapse Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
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
            disabled={!canStart || isResearching}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            {isResearching ? (
              <>
                <Microscope size={15} className="animate-spin" />
                <span>Simulating Deep Research...</span>
              </>
            ) : allCompleted ? (
              <>
                <Sparkles size={15} />
                <span>Re-Run Research</span>
              </>
            ) : (
              <>
                <Play size={15} />
                <span>Launch Autonomous Research</span>
              </>
            )}
          </button>

          {/* Collapse / Expand Toggle */}
          <button
            id="btn-toggle-collapse-research"
            className="btn btn-secondary btn-sm"
            onClick={() => setIsCollapsed(!isCollapsed)}
            style={{ padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '4px' }}
            title={isCollapsed ? 'Expand Research Stage' : 'Collapse Research Stage'}
          >
            {isCollapsed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
            <span>{isCollapsed ? 'Expand Lab' : 'Collapse Lab'}</span>
          </button>
        </div>
      </div>

      {/* Agents Research Cards Grid */}
      {!isCollapsed && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}>
          {agents.map((agent) => {
            const dossier = dossiers[agent.id];
            const isCurrentlyResearching = activeResearchAgentId === agent.id;

            return (
              <div
                key={agent.id}
                style={{
                  borderRadius: 'var(--radius-md)',
                  background: isCurrentlyResearching ? 'rgba(99, 102, 241, 0.1)' : 'var(--bg-surface-raised)',
                  border: isCurrentlyResearching
                    ? `1px solid ${agent.color}`
                    : dossier
                    ? `1px solid ${agent.color}44`
                    : '1px dashed var(--border-subtle)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                  transition: 'all 0.25s ease',
                  boxShadow: isCurrentlyResearching ? `0 0 20px ${agent.color}33` : 'none',
                }}
              >
                <div>
                  {/* Top Avatar & Name */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{
                        width: '34px',
                        height: '34px',
                        borderRadius: '8px',
                        background: `linear-gradient(135deg, ${agent.color}22, ${agent.color}44)`,
                        border: `1px solid ${agent.color}66`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '1.2rem',
                      }}>
                        {agent.avatar}
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{agent.name}</h4>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                          {agent.persona.split('&')[0]}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    {isCurrentlyResearching ? (
                      <span style={{
                        fontSize: '0.68rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        borderRadius: '999px',
                        background: 'rgba(56, 189, 248, 0.2)',
                        color: '#38bdf8',
                        border: '1px solid #38bdf8',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                      }}>
                        <Microscope size={11} className="animate-spin" />
                        ANALYZING
                      </span>
                    ) : dossier ? (
                      <span style={{
                        fontSize: '0.68rem',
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
                        <CheckCircle2 size={11} />
                        READY
                      </span>
                    ) : (
                      <span style={{
                        fontSize: '0.68rem',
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

                  {/* Assigned Idea Title */}
                  <div style={{
                    marginTop: '12px',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'rgba(0, 0, 0, 0.3)',
                    borderLeft: `3px solid ${agent.color}`,
                  }}>
                    <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      Proposed Idea / Pitch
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

                      {/* Feasibility score indicator */}
                      <div style={{ marginTop: '6px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                          <span>Estimated Feasibility</span>
                          <strong style={{ color: '#34d399' }}>{dossier.feasibilityScoreEst}/100</strong>
                        </div>
                        <div style={{ width: '100%', height: '4px', background: 'rgba(255, 255, 255, 0.08)', borderRadius: '2px', marginTop: '2px' }}>
                          <div style={{ width: `${dossier.feasibilityScoreEst}%`, height: '100%', background: '#10b981', borderRadius: '2px' }} />
                        </div>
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
      )}

      {/* Dossier Inspection Modal with Sticky Header & Backdrop Click to Close */}
      {selectedDossierAgent && selectedDossier && (
        <div
          id="dossier-modal-backdrop"
          onClick={() => setSelectedDossierAgent(null)}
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
              maxWidth: '720px',
              maxHeight: '85vh',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: '16px',
              border: `1px solid ${selectedDossierAgent.color}`,
              background: '#0d1117',
              boxShadow: `0 25px 60px rgba(0, 0, 0, 0.9), 0 0 35px ${selectedDossierAgent.color}33`,
              position: 'relative',
            }}
          >
            {/* FROZEN / STICKY MODAL HEADER */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '18px 24px',
              background: 'rgba(22, 27, 34, 0.98)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              flexShrink: 0,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '2rem' }}>{selectedDossierAgent.avatar}</span>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>
                      {selectedDossierAgent.name}'s Research Dossier
                    </h3>
                    <span style={{
                      fontSize: '0.75rem',
                      fontFamily: 'var(--font-mono)',
                      background: 'rgba(16, 185, 129, 0.2)',
                      color: '#34d399',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      border: '1px solid rgba(16, 185, 129, 0.4)',
                      fontWeight: 700,
                    }}>
                      Feasibility: {selectedDossier.feasibilityScoreEst}/100
                    </span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: '#94a3b8', marginTop: '2px' }}>
                    Proposal: "{selectedDossier.ideaTitle}"
                  </p>
                </div>
              </div>

              {/* HIGH-CONTRAST VISIBLE CLOSE BUTTON */}
              <button
                id="btn-close-dossier"
                onClick={() => setSelectedDossierAgent(null)}
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.18s ease',
                  flexShrink: 0,
                }}
                title="Close Dossier (Esc)"
              >
                <X size={22} />
              </button>
            </div>

            {/* SCROLLABLE DOSSIER CONTENT */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '18px',
              fontSize: '0.88rem',
            }}>
              {/* Executive Pitch */}
              <div style={{
                padding: '14px 16px',
                borderRadius: '8px',
                background: 'rgba(99, 102, 241, 0.12)',
                borderLeft: `4px solid ${selectedDossierAgent.color}`,
              }}>
                <span style={{ fontSize: '0.72rem', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', color: '#818cf8', fontWeight: 700 }}>
                  Executive Pitch
                </span>
                <p style={{ fontSize: '0.94rem', color: '#ffffff', marginTop: '4px', fontStyle: 'italic', lineHeight: 1.5 }}>
                  {selectedDossier.executivePitch}
                </p>
              </div>

              {/* Core Hypothesis */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '6px' }}>
                  🔍 Core Scientific / Strategic Hypothesis:
                </strong>
                <p style={{ color: '#cbd5e1', lineHeight: 1.55, background: 'rgba(255, 255, 255, 0.02)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
                  {selectedDossier.coreHypothesis}
                </p>
              </div>

              {/* Architectural Mechanisms */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '8px' }}>
                  ⚙️ Concrete Mechanisms & Layers:
                </strong>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#cbd5e1' }}>
                  {selectedDossier.mechanisms.map((mech, idx) => (
                    <li key={idx} style={{ lineHeight: 1.45 }}>{mech}</li>
                  ))}
                </ul>
              </div>

              {/* Empirical Precedents */}
              <div>
                <strong style={{ color: '#f8fafc', display: 'block', marginBottom: '8px' }}>
                  📊 Empirical Benchmarks & Precedents:
                </strong>
                <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#94a3b8' }}>
                  {selectedDossier.empiricalPrecedents.map((prec, idx) => (
                    <li key={idx} style={{ lineHeight: 1.45 }}>{prec}</li>
                  ))}
                </ul>
              </div>

              {/* Bottlenecks & Mitigation */}
              <div style={{
                padding: '16px',
                borderRadius: '8px',
                background: 'rgba(244, 63, 94, 0.08)',
                border: '1px solid rgba(244, 63, 94, 0.25)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fb7185', marginBottom: '8px', fontWeight: 700 }}>
                  <AlertTriangle size={16} />
                  <span>Identified Bottlenecks & Proactive Counter-Measures</span>
                </div>
                <ul style={{ paddingLeft: '20px', marginBottom: '10px', color: '#fda4af', fontSize: '0.84rem' }}>
                  {selectedDossier.bottlenecks.map((b, i) => (
                    <li key={i} style={{ lineHeight: 1.4 }}>{b}</li>
                  ))}
                </ul>
                <p style={{ fontSize: '0.84rem', color: '#cbd5e1', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '8px' }}>
                  <strong style={{ color: '#f8fafc' }}>Mitigation Strategy:</strong> {selectedDossier.counterMeasure}
                </p>
              </div>
            </div>

            {/* FROZEN / STICKY MODAL FOOTER */}
            <div style={{
              padding: '14px 24px',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              background: 'rgba(22, 27, 34, 0.98)',
              display: 'flex',
              justifyContent: 'flex-end',
              flexShrink: 0,
            }}>
              <button
                id="btn-close-dossier-footer"
                className="btn btn-secondary"
                onClick={() => setSelectedDossierAgent(null)}
              >
                Close Dossier (Esc)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
