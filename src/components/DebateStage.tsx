import React from 'react';
import type { Agent, Judge } from '../types/debate';

interface DebateStageProps {
  agents: Agent[];
  activeAgentId: string | null;
  currentRound: number;
  totalRounds: number;
  topic: string;
  judge: Judge;
  isSpeakingVoice: boolean;
  status: string;
}

export const DebateStage: React.FC<DebateStageProps> = ({
  agents,
  activeAgentId,
  currentRound,
  totalRounds,
  topic,
  judge,
  isSpeakingVoice,
  status,
}) => {
  const roundNames = [
    '',
    'Round 1: Idea Pitch & Factual Baseline',
    'Round 2: Adversarial Disproof & Fact-Check Clash',
    'Round 3: Defense & Counter-Disproof',
    'Round 4: Final Truth Synthesis',
  ];

  return (
    <div
      className="glass-panel"
      style={{
        position: 'relative',
        padding: '24px 20px',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, rgba(14, 17, 26, 0.95) 0%, rgba(9, 10, 16, 0.98) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {/* Upper Arena Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '-60px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '400px',
          height: '140px',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top Tribunal Bar: Presiding Judge Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px',
        marginBottom: '20px',
        padding: '10px 16px',
        borderRadius: 'var(--radius-md)',
        background: 'rgba(245, 158, 11, 0.08)',
        border: '1px solid rgba(245, 158, 11, 0.25)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '1.4rem' }}>{judge.avatar}</span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.72rem', color: '#f59e0b', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                PRESIDING TRIBUNAL
              </span>
              <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#fef3c7' }}>
                {judge.name}
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
              {judge.philosophy}
            </p>
          </div>
        </div>

        {/* Round Tracker Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-secondary)',
          }}>
            ROUND {currentRound} / {totalRounds}:
          </span>
          <span style={{
            fontSize: '0.82rem',
            fontWeight: 700,
            color: '#a5b4fc',
            background: 'rgba(99, 102, 241, 0.2)',
            padding: '3px 10px',
            borderRadius: '999px',
            border: '1px solid rgba(99, 102, 241, 0.3)',
          }}>
            {roundNames[currentRound] || 'Adjudication'}
          </span>
        </div>
      </div>

      {/* Central Debate Motion Banner */}
      <div style={{
        textAlign: 'center',
        marginBottom: '28px',
        padding: '0 12px',
      }}>
        <span style={{
          fontSize: '0.72rem',
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          MOTION UNDER DELIBERATION
        </span>
        <h2 style={{
          fontSize: '1.25rem',
          fontWeight: 700,
          color: '#ffffff',
          marginTop: '4px',
          maxWidth: '850px',
          margin: '4px auto 0',
          lineHeight: 1.35,
        }}>
          "{topic}"
        </h2>
      </div>

      {/* Podiums Arena: Fluid podium row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(${Math.max(160, Math.floor(100 / agents.length))}px, 1fr))`,
          gap: '14px',
          alignItems: 'flex-end',
          padding: '10px 0 6px',
        }}
      >
        {agents.map((agent) => {
          const isSpeaking = activeAgentId === agent.id;
          return (
            <div
              key={agent.id}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                transform: isSpeaking ? 'scale(1.04) translateY(-6px)' : 'scale(0.98)',
                zIndex: isSpeaking ? 10 : 1,
              }}
            >
              {/* Speaking Indicator Tag */}
              {isSpeaking && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-28px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    background: agent.color,
                    color: '#ffffff',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    fontFamily: 'var(--font-mono)',
                    boxShadow: `0 0 16px ${agent.color}`,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {isSpeakingVoice && (
                    <div className="waveform-container" style={{ color: '#ffffff' }}>
                      <div className="waveform-bar" />
                      <div className="waveform-bar" />
                      <div className="waveform-bar" />
                    </div>
                  )}
                  <span>SPEAKING NOW</span>
                </div>
              )}

              {/* Agent Avatar Podium Bubble */}
              <div
                className={isSpeaking ? 'speaking-pulse' : ''}
                style={{
                  width: isSpeaking ? '68px' : '56px',
                  height: isSpeaking ? '68px' : '56px',
                  borderRadius: '20px',
                  background: isSpeaking
                    ? `linear-gradient(135deg, ${agent.color}44, ${agent.color}88)`
                    : 'var(--bg-surface-raised)',
                  border: isSpeaking ? `2px solid ${agent.color}` : '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: isSpeaking ? '2rem' : '1.6rem',
                  boxShadow: isSpeaking ? `0 0 25px ${agent.color}66` : 'none',
                  color: agent.color,
                  transition: 'all 0.3s ease',
                  marginBottom: '10px',
                }}
              >
                {agent.avatar}
              </div>

              {/* Podium Base Stand */}
              <div
                style={{
                  width: '100%',
                  padding: '12px 10px',
                  borderRadius: 'var(--radius-md)',
                  background: isSpeaking ? 'rgba(255, 255, 255, 0.08)' : 'var(--bg-surface-raised)',
                  border: `1px solid ${isSpeaking ? agent.color : 'var(--border-subtle)'}`,
                  boxShadow: isSpeaking ? `0 10px 25px -5px ${agent.color}33` : 'none',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div style={{
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {agent.name}
                </div>

                <div style={{
                  marginTop: '4px',
                  padding: '3px 6px',
                  borderRadius: '4px',
                  background: 'rgba(245, 158, 11, 0.1)',
                  border: '1px solid rgba(245, 158, 11, 0.3)',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: '#fbbf24',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  💡 {agent.idea || 'Proposal'}
                </div>

                <div style={{
                  fontSize: '0.7rem',
                  color: isSpeaking ? '#ffffff' : 'var(--text-muted)',
                  marginTop: '6px',
                  lineHeight: 1.2,
                  height: '24px',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}>
                  {isSpeaking ? (
                    <span style={{ color: agent.color, fontWeight: 600 }}>Addressing forum...</span>
                  ) : status === 'debating' ? (
                    'Listening & preparing'
                  ) : (
                    agent.persona.split('&')[0]
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
