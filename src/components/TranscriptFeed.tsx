import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Quote, CheckCircle2, MessageSquare, ChevronDown, ChevronUp } from 'lucide-react';
import type { DebateSpeech, Agent } from '../types/debate';
import { speechService } from '../services/speechService';

interface TranscriptFeedProps {
  speeches: DebateSpeech[];
  agents: Agent[];
  isGenerating: boolean;
  activeAgent: Agent | null;
  playbackSpeed: number;
}

export const TranscriptFeed: React.FC<TranscriptFeedProps> = ({
  speeches,
  agents,
  isGenerating,
  activeAgent,
  playbackSpeed,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isUserScrolledUp, setIsUserScrolledUp] = useState<boolean>(false);
  const [unseenSpeeches, setUnseenSpeeches] = useState<number>(0);

  // Monitor scroll position inside the container
  const handleContainerScroll = () => {
    if (!containerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
    // User is considered at the bottom if within 120px of bottom
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 120;
    setIsUserScrolledUp(!isAtBottom);
    if (isAtBottom) {
      setUnseenSpeeches(0);
    }
  };

  // Scroll to bottom helper (ONLY scrolls the container, never the window!)
  const scrollToBottom = (smooth: boolean = true) => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
    setIsUserScrolledUp(false);
    setUnseenSpeeches(0);
  };

  const scrollToTop = () => {
    if (!containerRef.current) return;
    containerRef.current.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // When a new speech arrives: if user was already at the bottom, stay at the bottom; otherwise increment unseen counter
  useEffect(() => {
    if (!containerRef.current) return;
    if (!isUserScrolledUp) {
      scrollToBottom(true);
    } else {
      setUnseenSpeeches((prev) => prev + 1);
    }
  }, [speeches.length]);

  const handlePlaySpeechAudio = (speech: DebateSpeech, agent: Agent) => {
    speechService.speak(speech.content, agent, playbackSpeed);
  };

  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        height: '780px',
        position: 'relative',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingBottom: '14px',
        marginBottom: '16px',
        borderBottom: '1px solid var(--border-subtle)',
        flexShrink: 0,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MessageSquare size={18} color="#6366f1" />
          <h3 style={{ fontSize: '1.1rem' }}>Debate Hansard & Transcript</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            fontSize: '0.75rem',
            fontFamily: 'var(--font-mono)',
            color: 'var(--text-secondary)',
          }}>
            {speeches.length} {speeches.length === 1 ? 'SPEECH RECORDED' : 'SPEECHES RECORDED'}
          </span>

          {speeches.length > 2 && (
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                onClick={scrollToTop}
                className="btn btn-secondary btn-sm"
                style={{ padding: '3px 6px', fontSize: '0.7rem' }}
                title="Scroll to Top"
              >
                <ChevronUp size={13} />
              </button>
              <button
                onClick={() => scrollToBottom(true)}
                className="btn btn-secondary btn-sm"
                style={{ padding: '3px 6px', fontSize: '0.7rem' }}
                title="Scroll to Bottom"
              >
                <ChevronDown size={13} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Speeches Scrollable Container */}
      <div
        id="transcript-scroll-container"
        ref={containerRef}
        onScroll={handleContainerScroll}
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
          paddingRight: '8px',
          scrollBehavior: 'smooth',
        }}
      >
        {speeches.length === 0 && !isGenerating && (
          <div style={{
            margin: 'auto',
            textAlign: 'center',
            padding: '40px 20px',
            color: 'var(--text-muted)',
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>⚔️</div>
            <h4 style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '6px' }}>
              The Agora Floor is Quiet
            </h4>
            <p style={{ fontSize: '0.85rem', maxWidth: '400px', margin: '0 auto' }}>
              Review the agent dossiers above and click <strong>"Commence Debate"</strong> to start the adversarial clash.
            </p>
          </div>
        )}

        {speeches.map((speech) => {
          const agent = agents.find((a) => a.id === speech.agentId);
          if (!agent) return null;

          const counteredAgent = speech.disprovingAgentId
            ? agents.find((a) => a.id === speech.disprovingAgentId)
            : null;

          return (
            <div
              key={speech.id}
              style={{
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-surface-raised)',
                border: `1px solid ${agent.color}44`,
                padding: '18px',
                position: 'relative',
                transition: 'all 0.2s ease',
              }}
            >
              {/* Top metadata bar */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '12px',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '10px',
                      background: `linear-gradient(135deg, ${agent.color}22, ${agent.color}55)`,
                      border: `1px solid ${agent.color}88`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.2rem',
                    }}
                  >
                    {agent.avatar}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.95rem', color: '#ffffff' }}>
                        {agent.name}
                      </span>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 600,
                        padding: '2px 8px',
                        borderRadius: '4px',
                        background: 'rgba(245, 158, 11, 0.15)',
                        border: '1px solid rgba(245, 158, 11, 0.3)',
                        color: '#fbbf24',
                      }}>
                        💡 {agent.idea || 'Championed Proposal'}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {agent.persona}
                    </span>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    fontSize: '0.72rem',
                    fontFamily: 'var(--font-mono)',
                    background: 'rgba(255, 255, 255, 0.05)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    color: 'var(--text-secondary)',
                  }}>
                    {speech.roundName}
                  </span>

                  <button
                    onClick={() => handlePlaySpeechAudio(speech, agent)}
                    className="btn btn-secondary btn-sm"
                    style={{ padding: '4px 8px' }}
                    title="Listen to this speech"
                  >
                    <Volume2 size={13} />
                  </button>
                </div>
              </div>

              {/* Adversarial Disproof Target Callout */}
              {(speech.disprovingAgentId || speech.targetIdea) && (
                <div style={{
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: 'rgba(244, 63, 94, 0.12)',
                  border: '1px solid rgba(244, 63, 94, 0.3)',
                  fontSize: '0.78rem',
                  color: '#fda4af',
                  marginBottom: '10px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontWeight: 800 }}>🎯 TARGETED DISPROOF:</span>
                    <span>Attempting to disprove "{speech.targetIdea || (counteredAgent ? counteredAgent.idea : 'Rival Proposal')}"</span>
                  </div>
                  {speech.claimedFlawInRival && (
                    <div style={{ fontSize: '0.74rem', color: '#fecdd3' }}>
                      <strong>Exposed Flaw:</strong> {speech.claimedFlawInRival}
                    </div>
                  )}
                </div>
              )}

              {/* Main Speech Content */}
              <div style={{
                fontSize: '0.92rem',
                color: '#e2e8f0',
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
              }}>
                {speech.content}
              </div>

              {/* Rhetorical Highlight callout if present */}
              {speech.rhetoricalHighlight && (
                <div style={{
                  marginTop: '12px',
                  padding: '8px 12px',
                  borderRadius: '6px',
                  background: 'rgba(0, 0, 0, 0.3)',
                  borderLeft: `3px solid ${agent.color}`,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '8px',
                  fontSize: '0.82rem',
                  fontStyle: 'italic',
                  color: '#cbd5e1',
                }}>
                  <Quote size={14} color={agent.color} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{speech.rhetoricalHighlight}</span>
                </div>
              )}

              {/* Empirical Evidence Cited */}
              {speech.factualEvidenceCited && speech.factualEvidenceCited.length > 0 && (
                <div style={{
                  marginTop: '10px',
                  padding: '6px 10px',
                  borderRadius: '6px',
                  background: 'rgba(56, 189, 248, 0.08)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  fontSize: '0.74rem',
                  color: '#bae6fd',
                }}>
                  <strong style={{ color: '#38bdf8' }}>📊 Facts & Metrics Cited: </strong>
                  {speech.factualEvidenceCited.join(' • ')}
                </div>
              )}

              {/* Key Arguments Pills */}
              {speech.keyArguments && speech.keyArguments.length > 0 && (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  marginTop: '12px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                }}>
                  {speech.keyArguments.map((arg, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '0.72rem',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '4px',
                        padding: '2px 6px',
                        color: '#94a3b8',
                      }}
                    >
                      <CheckCircle2 size={11} color="#10b981" />
                      {arg}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Live Generating Placeholder */}
        {isGenerating && activeAgent && (
          <div
            style={{
              borderRadius: 'var(--radius-md)',
              background: 'rgba(99, 102, 241, 0.08)',
              border: `1px dashed ${activeAgent.color}`,
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              animation: 'pulse 2s infinite',
            }}
          >
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                background: `${activeAgent.color}22`,
                border: `1px solid ${activeAgent.color}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
              }}
            >
              {activeAgent.avatar}
            </div>
            <div>
              <div style={{ fontSize: '0.88rem', fontWeight: 600, color: '#ffffff' }}>
                {activeAgent.name} is synthesizing speech...
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                Constructing arguments and cross-examining previous statements
                <span className="typing-cursor" />
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Floating Jump to Latest Button when user scrolled up */}
      {isUserScrolledUp && (
        <button
          id="btn-jump-to-latest-speech"
          onClick={() => scrollToBottom(true)}
          style={{
            position: 'absolute',
            bottom: '24px',
            right: '28px',
            padding: '8px 16px',
            borderRadius: '999px',
            background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
            color: '#ffffff',
            border: 'none',
            boxShadow: '0 6px 20px rgba(99, 102, 241, 0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.78rem',
            fontWeight: 700,
            cursor: 'pointer',
            zIndex: 20,
            transition: 'all 0.2s ease',
          }}
        >
          <ChevronDown size={15} />
          <span>Scroll to Latest {unseenSpeeches > 0 ? `(${unseenSpeeches} new)` : ''}</span>
        </button>
      )}
    </div>
  );
};
