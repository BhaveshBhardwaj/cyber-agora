import React from 'react';
import { Play, Pause, SkipForward, FastForward, RotateCcw } from 'lucide-react';
import type { DebateStatus } from '../types/debate';

interface DebateControlsProps {
  status: DebateStatus;
  currentSpeechIndex: number;
  totalExpectedSpeeches: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStep: () => void;
  onSkipToVerdict: () => void;
  onReset: () => void;
  canStart: boolean;
}

export const DebateControls: React.FC<DebateControlsProps> = ({
  status,
  currentSpeechIndex,
  totalExpectedSpeeches,
  onStart,
  onPause,
  onResume,
  onStep,
  onSkipToVerdict,
  onReset,
  canStart,
}) => {
  const progressPercent = totalExpectedSpeeches > 0
    ? Math.min(100, Math.round((currentSpeechIndex / totalExpectedSpeeches) * 100))
    : 0;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '16px 24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        background: 'rgba(14, 17, 26, 0.95)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      {/* Left: Primary Start/Pause/Step Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        {status === 'idle' && (
          <button
            id="btn-start-debate"
            className="btn btn-primary"
            onClick={onStart}
            disabled={!canStart}
            style={{
              padding: '10px 24px',
              fontSize: '1rem',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)',
            }}
          >
            <Play size={18} fill="currentColor" />
            <span>Commence Debate</span>
          </button>
        )}

        {status === 'debating' && (
          <button
            id="btn-pause-debate"
            className="btn btn-secondary"
            onClick={onPause}
          >
            <Pause size={18} />
            <span>Pause Debate</span>
          </button>
        )}

        {status === 'paused' && (
          <button
            id="btn-resume-debate"
            className="btn btn-primary"
            onClick={onResume}
          >
            <Play size={18} fill="currentColor" />
            <span>Resume</span>
          </button>
        )}

        {(status === 'debating' || status === 'paused') && (
          <>
            <button
              id="btn-step-turn"
              className="btn btn-secondary"
              onClick={onStep}
              title="Generate the next single speaker turn"
            >
              <SkipForward size={16} />
              <span>Next Speaker</span>
            </button>

            <button
              id="btn-skip-verdict"
              className="btn btn-secondary"
              onClick={onSkipToVerdict}
              title="Fast-forward straight to the Judge's Verdict"
              style={{ color: '#f59e0b', borderColor: 'rgba(245, 158, 11, 0.3)' }}
            >
              <FastForward size={16} />
              <span>Fast-Forward to Verdict</span>
            </button>
          </>
        )}

        {status === 'completed' && (
          <button
            id="btn-new-debate"
            className="btn btn-primary"
            onClick={onReset}
          >
            <RotateCcw size={16} />
            <span>Conduct Another Debate</span>
          </button>
        )}
      </div>

      {/* Right: Progress Tracker */}
      <div style={{ flex: 1, minWidth: '220px', maxWidth: '400px' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--text-secondary)',
          marginBottom: '6px',
        }}>
          <span>ARENA PROGRESS</span>
          <span>{currentSpeechIndex} / {totalExpectedSpeeches} SPEECHES ({progressPercent}%)</span>
        </div>
        <div style={{
          width: '100%',
          height: '6px',
          borderRadius: '999px',
          background: 'rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
        }}>
          <div
            style={{
              height: '100%',
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #10b981 100%)',
              transition: 'width 0.4s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
};
