import React from 'react';
import { Key, RotateCcw, Scale, HelpCircle, Microscope } from 'lucide-react';
import type { DebateStatus, ApiSettings } from '../types/debate';

interface NavbarProps {
  status: DebateStatus;
  currentRound: number;
  totalRounds: number;
  apiSettings: ApiSettings;
  onOpenSettings: () => void;
  onReset: () => void;
  onOpenInfo: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  status,
  currentRound,
  totalRounds,
  apiSettings,
  onOpenSettings,
  onReset,
  onOpenInfo,
}) => {
  const getStatusBadge = () => {
    switch (status) {
      case 'researching':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(56, 189, 248, 0.2)',
            color: '#7dd3fc',
            border: '1px solid rgba(56, 189, 248, 0.4)',
          }}>
            <Microscope size={14} className="animate-spin" />
            INDIVIDUAL FACT-RESEARCH IN PROGRESS
          </span>
        );
      case 'debating':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(99, 102, 241, 0.2)',
            color: '#a5b4fc',
            border: '1px solid rgba(99, 102, 241, 0.4)',
          }}>
            <span style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#6366f1',
              boxShadow: '0 0 10px #6366f1',
            }} />
            ROUND {currentRound} OF {totalRounds}: ADVERSARIAL CLASH
          </span>
        );
      case 'judging':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(245, 158, 11, 0.2)',
            color: '#fcd34d',
            border: '1px solid rgba(245, 158, 11, 0.4)',
          }}>
            <Scale size={14} className="animate-spin" />
            FACT-CHECKING TRIBUNAL AUDITING CLAIMS
          </span>
        );
      case 'completed':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(16, 185, 129, 0.2)',
            color: '#6ee7b7',
            border: '1px solid rgba(16, 185, 129, 0.4)',
          }}>
            🏆 AUDIT COMPLETE • WINNER DECLARED
          </span>
        );
      case 'paused':
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(244, 63, 94, 0.2)',
            color: '#fda4af',
            border: '1px solid rgba(244, 63, 94, 0.4)',
          }}>
            ⏸️ CLASH PAUSED
          </span>
        );
      default:
        return (
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '5px 12px',
            borderRadius: '999px',
            fontSize: '0.8rem',
            fontFamily: 'var(--font-mono)',
            fontWeight: 600,
            background: 'rgba(255, 255, 255, 0.05)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border-subtle)',
          }}>
            ⚡ ARENA READY FOR DISPROOF
          </span>
        );
    }
  };

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '14px 24px',
      borderBottom: '1px solid var(--border-subtle)',
      background: 'rgba(10, 12, 18, 0.85)',
      backdropFilter: 'blur(12px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
    }}>
      {/* Brand & Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.2rem',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)',
        }}>
          ⚖️
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1 style={{
              fontSize: '1.25rem',
              fontWeight: 900,
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, #ffffff 40%, #a5b4fc 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>
              CYBER-AGORA
            </h1>
            <span style={{
              fontSize: '0.68rem',
              background: 'rgba(99, 102, 241, 0.2)',
              border: '1px solid rgba(99, 102, 241, 0.4)',
              color: '#818cf8',
              padding: '2px 7px',
              borderRadius: '6px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
            }}>
              FACT-CHECKING ARENA
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            Multi-Agent Idea Clash & Empirical Truth Tribunal
          </p>
        </div>
      </div>

      {/* Middle Status */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {getStatusBadge()}
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button
          id="btn-info"
          className="btn btn-secondary btn-sm"
          onClick={onOpenInfo}
          title="How It Works"
          style={{ padding: '7px 12px' }}
        >
          <HelpCircle size={15} />
          <span style={{ display: 'inline' }}>Guide</span>
        </button>

        <button
          id="btn-api-settings"
          className="btn btn-secondary btn-sm"
          onClick={onOpenSettings}
          title="AI Engine & API Keys"
          style={{
            position: 'relative',
            border: apiSettings.apiKey ? '1px solid rgba(16, 185, 129, 0.4)' : undefined,
          }}
        >
          <Key size={15} color={apiSettings.apiKey ? '#34d399' : undefined} />
          <span>{apiSettings.provider === 'mock' ? 'Smart Simulation' : apiSettings.provider.toUpperCase()}</span>
          {apiSettings.apiKey && (
            <span style={{
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: '#10b981',
              marginLeft: '4px'
            }} />
          )}
        </button>

        <button
          id="btn-reset-arena"
          className="btn btn-secondary btn-sm"
          onClick={onReset}
          title="Reset Arena"
          style={{ color: 'var(--text-muted)' }}
        >
          <RotateCcw size={15} />
          <span>Reset</span>
        </button>
      </div>
    </header>
  );
};
