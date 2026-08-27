import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, Award, Download, Copy, Check, Scale, AlertCircle, ShieldCheck, CheckCircle2, XCircle } from 'lucide-react';
import type { DebateVerdict, Agent, DebateSpeech } from '../types/debate';

interface JudgeVerdictProps {
  verdict: DebateVerdict;
  agents: Agent[];
  speeches: DebateSpeech[];
  topic: string;
  onRestart: () => void;
}

export const JudgeVerdict: React.FC<JudgeVerdictProps> = ({
  verdict,
  agents,
  speeches,
  topic,
  onRestart,
}) => {
  const [copied, setCopied] = React.useState(false);

  const winner = agents.find((a) => a.id === verdict.winnerId) || agents[0];
  const winnerScore = verdict.scores[winner.id]?.totalScore || 92;

  // Trigger celebration confetti
  useEffect(() => {
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 400);
    } catch {
      // ignore
    }
  }, []);

  const handleCopyTranscript = () => {
    const text = `# Fact-Checking Tribunal & Judicial Audit Report
Challenge Problem: "${topic}"
Presiding Arbiter: ${verdict.judgeName}
Winning Proposal: "${verdict.winningIdea}" championed by ${winner.name} (Score: ${winnerScore}/100)

## Tribunal Executive Summary
${verdict.executiveSummary}

## Decisive Factual Turning Point
${verdict.decisiveFactor}

## Competing Proposals & Fact-Check Audit
${Object.values(verdict.scores)
  .sort((a, b) => a.rank - b.rank)
  .map((s) => {
    const a = agents.find((ag) => ag.id === s.agentId);
    return `### Rank #${s.rank}: "${s.ideaTitle}" (${a?.name || 'Agent'}) - Total Score: ${s.totalScore}/100
- Survival Verdict: ${s.survivalVerdict}
- Factual Accuracy: ${s.factualAccuracyScore}/100 | Viability: ${s.ideaViabilityScore}/100 | Disproof Effectiveness: ${s.disproofEffectivenessScore}/100 | Resilience: ${s.resilienceToDisproofScore}/100
- Factual Critique: ${s.critique}
- Verified Facts: ${s.verifiedFacts?.join('; ') || 'Verified empirical baseline'}
- Debunked Flaws: ${s.debunkedFlaws?.join('; ') || 'None noted'}
- Standout Quote: ${s.standoutQuote}`;
  })
  .join('\n\n')}

## Hansard Debate Transcript
${speeches.map((s) => {
  const a = agents.find((ag) => ag.id === s.agentId);
  return `### [${s.roundName}] ${a?.name || 'Debater'} (Idea: "${a?.idea}"):
${s.content}
${s.factualEvidenceCited ? `Facts Cited: ${s.factualEvidenceCited.join(', ')}` : ''}`;
}).join('\n\n')}
`;

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadReport = () => {
    const text = `# Fact-Checking Tribunal & Judicial Audit Report
Challenge Problem: "${topic}"
Presiding Arbiter: ${verdict.judgeName}
Winning Proposal: "${verdict.winningIdea}" championed by ${winner.name} (Score: ${winnerScore}/100)

## Tribunal Executive Summary
${verdict.executiveSummary}

## Decisive Factor
${verdict.decisiveFactor}

## Full Scores Breakdown & Fact-Check Audit
${Object.values(verdict.scores)
  .sort((a, b) => a.rank - b.rank)
  .map((s) => {
    const a = agents.find((ag) => ag.id === s.agentId);
    return `- Rank ${s.rank}: "${s.ideaTitle}" (${a?.name}) [${s.survivalVerdict}] Total: ${s.totalScore}/100\n  Critique: ${s.critique}`;
  })
  .join('\n')}

## Speeches Transcript
${speeches.map((s) => {
  const a = agents.find((ag) => ag.id === s.agentId);
  return `### [${s.roundName}] ${a?.name} ("${a?.idea}"):\n${s.content}\n`;
}).join('\n')}
`;

    const blob = new Blob([text], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `fact_check_verdict_${Date.now()}.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const sortedScores = Object.values(verdict.scores).sort((a, b) => a.rank - b.rank);

  return (
    <div
      className="glass-panel modal-animate"
      style={{
        padding: '32px 24px',
        border: '1px solid rgba(245, 158, 11, 0.4)',
        background: 'linear-gradient(180deg, rgba(20, 24, 38, 0.98) 0%, rgba(10, 12, 18, 0.98) 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Top Banner: Winner Declaration */}
      <div style={{ textAlign: 'center', marginBottom: '32px', position: 'relative' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '999px',
          background: 'rgba(245, 158, 11, 0.15)',
          border: '1px solid #f59e0b',
          color: '#fbbf24',
          fontSize: '0.82rem',
          fontWeight: 800,
          fontFamily: 'var(--font-mono)',
          marginBottom: '14px',
        }}>
          <Trophy size={16} />
          <span>OFFICIAL FACT-CHECKING TRIBUNAL VERDICT</span>
        </div>

        <h2 style={{
          fontSize: '2.2rem',
          fontWeight: 900,
          letterSpacing: '-0.03em',
        }}>
          Winning Solution: <span className="shimmer-text">"{verdict.winningIdea || winner.idea}"</span>
        </h2>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          marginTop: '10px',
          padding: '6px 16px',
          borderRadius: '8px',
          background: 'rgba(16, 185, 129, 0.15)',
          border: '1px solid rgba(16, 185, 129, 0.4)',
          color: '#34d399',
          fontSize: '0.9rem',
          fontWeight: 700,
        }}>
          <ShieldCheck size={16} />
          <span>Championed by {winner.name} • Score: {winnerScore}/100 • SURVIVED ALL DISPROOF ATTEMPTS</span>
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
          Tested against the overarching challenge: "{topic}"
        </p>

        {/* Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '18px', flexWrap: 'wrap' }}>
          <button
            id="btn-copy-transcript"
            onClick={handleCopyTranscript}
            className="btn btn-secondary btn-sm"
          >
            {copied ? <Check size={14} color="#34d399" /> : <Copy size={14} />}
            <span>{copied ? 'Audit Copied!' : 'Copy Fact-Check Audit'}</span>
          </button>

          <button
            id="btn-download-report"
            onClick={handleDownloadReport}
            className="btn btn-secondary btn-sm"
          >
            <Download size={14} />
            <span>Export Report (.md)</span>
          </button>

          <button
            onClick={onRestart}
            className="btn btn-primary btn-sm"
          >
            <Scale size={14} />
            <span>New Challenge</span>
          </button>
        </div>
      </div>

      {/* Dual Summary Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '16px',
        marginBottom: '28px',
      }}>
        {/* Executive Summary */}
        <div style={{
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-surface-raised)',
          border: '1px solid var(--border-subtle)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Scale size={18} color="#f59e0b" />
            <h4 style={{ fontSize: '1rem', color: '#fef3c7' }}>Tribunal Fact-Check Findings</h4>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6 }}>
            {verdict.executiveSummary}
          </p>
          <div style={{
            marginTop: '12px',
            paddingTop: '10px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            <span>Presiding Fact-Checker:</span>
            <strong style={{ color: '#f59e0b' }}>{verdict.judgeName}</strong>
          </div>
        </div>

        {/* Decisive Turning Point */}
        <div style={{
          padding: '20px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-surface-raised)',
          border: '1px solid rgba(99, 102, 241, 0.3)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Award size={18} color="#6366f1" />
            <h4 style={{ fontSize: '1rem', color: '#e0e7ff' }}>Decisive Empirical Factor</h4>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#cbd5e1', lineHeight: 1.6 }}>
            {verdict.decisiveFactor}
          </p>
          {verdict.keyClashes && verdict.keyClashes.length > 0 && (
            <div style={{ marginTop: '12px' }}>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Key Clash Areas:
              </span>
              <ul style={{ paddingLeft: '18px', marginTop: '4px', fontSize: '0.78rem', color: '#94a3b8' }}>
                {verdict.keyClashes.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Full Scoreboard: Idea Leaderboard */}
      <div style={{ marginBottom: '32px' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Trophy size={18} color="#f59e0b" />
          Ranked Idea Leaderboard & Fact-Check Scorecards
        </h3>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          gap: '16px',
        }}>
          {sortedScores.map((score) => {
            const agent = agents.find((a) => a.id === score.agentId);
            if (!agent) return null;

            const isCurrentWinner = agent.id === winner.id;

            return (
              <div
                key={score.agentId}
                style={{
                  borderRadius: 'var(--radius-md)',
                  background: isCurrentWinner ? 'rgba(245, 158, 11, 0.07)' : 'var(--bg-surface-raised)',
                  border: `1px solid ${isCurrentWinner ? '#f59e0b' : 'var(--border-subtle)'}`,
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  {/* Rank Header */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{
                        fontSize: '0.9rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-mono)',
                        padding: '2px 8px',
                        borderRadius: '6px',
                        background: score.rank === 1 ? '#f59e0b' : 'rgba(255, 255, 255, 0.1)',
                        color: score.rank === 1 ? '#000000' : '#ffffff',
                      }}>
                        #{score.rank}
                      </span>
                      <span style={{ fontSize: '1.3rem' }}>{agent.avatar}</span>
                      <span style={{ fontWeight: 700, fontSize: '0.98rem', color: '#ffffff' }}>
                        {agent.name}
                      </span>
                    </div>

                    <span style={{
                      fontSize: '1.2rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      color: isCurrentWinner ? '#34d399' : '#e2e8f0',
                    }}>
                      {score.totalScore}
                    </span>
                  </div>

                  {/* Proposed Idea Title */}
                  <div style={{
                    marginTop: '10px',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    background: 'rgba(0, 0, 0, 0.35)',
                    borderLeft: `3px solid ${agent.color}`,
                  }}>
                    <span style={{ fontSize: '0.68rem', color: '#fbbf24', textTransform: 'uppercase', fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      Proposed Idea:
                    </span>
                    <div style={{ fontSize: '0.84rem', fontWeight: 600, color: '#f8fafc', marginTop: '2px', lineHeight: 1.3 }}>
                      "{score.ideaTitle || agent.idea}"
                    </div>
                  </div>

                  {/* Survival Verdict Badge */}
                  <div style={{ marginTop: '10px' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '4px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: score.survivalVerdict === 'SURVIVED DISPROOF'
                        ? 'rgba(16, 185, 129, 0.15)'
                        : score.survivalVerdict === 'PARTIALLY FRACTURED'
                        ? 'rgba(245, 158, 11, 0.15)'
                        : 'rgba(244, 63, 94, 0.15)',
                      color: score.survivalVerdict === 'SURVIVED DISPROOF'
                        ? '#34d399'
                        : score.survivalVerdict === 'PARTIALLY FRACTURED'
                        ? '#fbbf24'
                        : '#fb7185',
                      border: `1px solid ${
                        score.survivalVerdict === 'SURVIVED DISPROOF'
                          ? 'rgba(16, 185, 129, 0.4)'
                          : score.survivalVerdict === 'PARTIALLY FRACTURED'
                          ? 'rgba(245, 158, 11, 0.4)'
                          : 'rgba(244, 63, 94, 0.4)'
                      }`,
                    }}>
                      {score.survivalVerdict === 'SURVIVED DISPROOF' ? (
                        <CheckCircle2 size={13} />
                      ) : score.survivalVerdict === 'PARTIALLY FRACTURED' ? (
                        <AlertCircle size={13} />
                      ) : (
                        <XCircle size={13} />
                      )}
                      {score.survivalVerdict}
                    </span>
                  </div>

                  {/* 4 Fact-Checking Rubrics */}
                  <div style={{ marginTop: '14px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {/* Factual Accuracy */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        <span>Factual Accuracy (30%)</span>
                        <strong style={{ color: '#ffffff' }}>{score.factualAccuracyScore}</strong>
                      </div>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', marginTop: '2px' }}>
                        <div style={{ width: `${score.factualAccuracyScore}%`, height: '100%', background: '#38bdf8', borderRadius: '2px' }} />
                      </div>
                    </div>

                    {/* Idea Viability */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        <span>Real-World Viability (25%)</span>
                        <strong style={{ color: '#ffffff' }}>{score.ideaViabilityScore}</strong>
                      </div>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', marginTop: '2px' }}>
                        <div style={{ width: `${score.ideaViabilityScore}%`, height: '100%', background: '#10b981', borderRadius: '2px' }} />
                      </div>
                    </div>

                    {/* Disproof of Rivals */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        <span>Disproof of Rivals (25%)</span>
                        <strong style={{ color: '#ffffff' }}>{score.disproofEffectivenessScore}</strong>
                      </div>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', marginTop: '2px' }}>
                        <div style={{ width: `${score.disproofEffectivenessScore}%`, height: '100%', background: '#a855f7', borderRadius: '2px' }} />
                      </div>
                    </div>

                    {/* Resilience to Disproof */}
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                        <span>Resilience to Disproof (20%)</span>
                        <strong style={{ color: '#ffffff' }}>{score.resilienceToDisproofScore}</strong>
                      </div>
                      <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px', marginTop: '2px' }}>
                        <div style={{ width: `${score.resilienceToDisproofScore}%`, height: '100%', background: '#f59e0b', borderRadius: '2px' }} />
                      </div>
                    </div>
                  </div>

                  {/* Factual Critique */}
                  <p style={{ fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.45, marginTop: '12px' }}>
                    {score.critique}
                  </p>

                  {/* Verified Facts vs Debunked Flaws */}
                  <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {score.verifiedFacts && score.verifiedFacts.length > 0 && (
                      <div style={{ fontSize: '0.72rem', color: '#34d399', display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
                        <Check size={13} style={{ flexShrink: 0, marginTop: '1px' }} />
                        <span><strong>Verified Facts:</strong> {score.verifiedFacts[0]}</span>
                      </div>
                    )}
                    {score.debunkedFlaws && score.debunkedFlaws.length > 0 && (
                      <div style={{ fontSize: '0.72rem', color: '#fda4af', display: 'flex', alignItems: 'flex-start', gap: '4px' }}>
                        <AlertCircle size={13} style={{ flexShrink: 0, marginTop: '1px' }} />
                        <span><strong>Identified Risk:</strong> {score.debunkedFlaws[0]}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
