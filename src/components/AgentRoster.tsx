import React, { useState } from 'react';
import { Plus, UserPlus, Trash2, Edit2, Lightbulb, Database, Sparkles, MessageSquare, Send, Check } from 'lucide-react';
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
  onBulkConfigureAgents?: (promptText: string) => Promise<void>;
  isDebateActive: boolean;
}

const BULK_PRESET_PROMPTS = [
  {
    label: '⚡ 7 Clean Grid Storage Solutions',
    prompt: `1. Molten Nitrate Salt Thermal Storage (650°C) with 85% round-trip efficiency
2. Adiabatic Compressed Air in Deep Salt Caverns (A-CAES) under $10/kWh capital cost
3. Prismatic Sodium-Ion (Na-Ion) Battery Arrays without cobalt or nickel
4. Deep-Shaft Kinetic Gravity Piston (Hevi-Lift) with zero degradation over 50 years
5. Supercritical CO2 High-Temperature Closed-Loop Geothermal Turbines
6. Iron-Air Long-Duration Reversible Rust Cells for multi-day grid buffering
7. Liquid Air Cryogenic Expansion (LAES) utilizing off-peak electricity`,
  },
  {
    label: '🧠 6 Frontier AI Alignment Paradigms',
    prompt: `1. Mechanistic Residual Stream Circuit Probing with Sparse Autoencoders
2. Cryptographic Hardware Enclave Safety Monitors with Zero-Knowledge Proofs
3. Recursive Dialectical Self-Auditing Swarms with Debater Invariants
4. Formal Mathematical Verification of Safety Invariants in Neural Weights
5. Latent Space Activation Steering Vectors with Monosemantic Clamping
6. Autonomous Evolutionary Adversarial Red-Team Stress Fuzzers`,
  },
  {
    label: '🚀 6 Deep Space Propulsion Systems',
    prompt: `1. Pulsed Magnetic Induction Fusion Rockets with high specific impulse
2. Direct Fission-Fragment Plasma Drives for continuous high-thrust acceleration
3. Superconducting Hall-Effect Xenon Ion Thrusters for deep-space cruise
4. Laser-Thermal Beamed Energy Sails powered by orbital laser arrays
5. Antimatter-Catalyzed Micro-Fission Propulsion for rapid interplanetary transit
6. Closed-Loop Nuclear Thermal Gas-Core Turbines with regenerative cooling`,
  },
];

export const AgentRoster: React.FC<AgentRosterProps> = ({
  agents,
  onAddCustom,
  onEditAgent,
  onRemoveAgent,
  onAddPreset,
  onUpdateAgentIdea,
  onUpdateAgentFacts,
  onAutoBrainstorm,
  onBulkConfigureAgents,
  isDebateActive,
}) => {
  const [bulkPrompt, setBulkPrompt] = useState<string>('');
  const [isProcessingBulk, setIsProcessingBulk] = useState<boolean>(false);
  const [bulkFeedback, setBulkFeedback] = useState<string | null>(null);
  const [showBulkPromptBox, setShowBulkPromptBox] = useState<boolean>(false);

  const unusedPresets = PRESET_AGENTS.filter(
    (p) => !agents.some((a) => a.id === p.id)
  );

  const handleRunBulkConfigure = async () => {
    if (!bulkPrompt.trim() || !onBulkConfigureAgents) return;
    setIsProcessingBulk(true);
    setBulkFeedback(null);
    try {
      await onBulkConfigureAgents(bulkPrompt);
      setBulkFeedback(`Successfully auto-configured agents from your prompt!`);
      setTimeout(() => setBulkFeedback(null), 4500);
    } catch (err) {
      console.error(err);
    } finally {
      setIsProcessingBulk(false);
    }
  };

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
            <button
              id="btn-toggle-bulk-chat"
              className={`btn btn-sm ${showBulkPromptBox ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setShowBulkPromptBox(!showBulkPromptBox)}
              title="Enter 6-7 ideas in one prompt to auto-configure agents"
            >
              <MessageSquare size={14} color="#38bdf8" />
              <span>💬 One-Prompt Ingest</span>
            </button>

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
              <span>Add Single Champion</span>
            </button>
          </div>
        )}
      </div>

      {/* ONE-PROMPT BULK IDEA CHAT BOX */}
      {!isDebateActive && (showBulkPromptBox || agents.length < 3) && (
        <div style={{
          marginBottom: '22px',
          padding: '18px 20px',
          borderRadius: 'var(--radius-md)',
          background: 'linear-gradient(135deg, rgba(14, 20, 36, 0.95) 0%, rgba(10, 14, 24, 0.98) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.35)',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5), 0 0 25px rgba(56, 189, 248, 0.15)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                background: 'rgba(56, 189, 248, 0.2)',
                border: '1px solid #38bdf8',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <MessageSquare size={16} color="#38bdf8" />
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#f8fafc' }}>
                One-Prompt Multi-Idea Auto-Configurator
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: '#38bdf8' }}>
              ENTER 5-10 IDEAS AT ONCE
            </span>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '10px', lineHeight: 1.4 }}>
            Enter or paste as many ideas as you want (e.g. 6-7 ideas, numbered or freeform). The AI will instantly decompose them into distinct technical champions equipped with avatars, domain personas, and empirical briefings.
          </p>

          {/* Preset Example Chips */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
            <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
              Try Example:
            </span>
            {BULK_PRESET_PROMPTS.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setBulkPrompt(sample.prompt)}
                className="btn btn-secondary btn-sm"
                style={{ padding: '2px 8px', fontSize: '0.72rem', background: 'rgba(255, 255, 255, 0.04)' }}
              >
                {sample.label}
              </button>
            ))}
          </div>

          {/* Prompt Textarea */}
          <textarea
            id="bulk-ideas-prompt-input"
            rows={4}
            value={bulkPrompt}
            onChange={(e) => setBulkPrompt(e.target.value)}
            placeholder="Paste 6-7 ideas, e.g.:&#10;1. Molten Nitrate Salt Storage (650°C)&#10;2. Adiabatic Compressed Air in Salt Caverns&#10;3. Prismatic Sodium-Ion Grid Battery Arrays&#10;4. Deep-Shaft Kinetic Gravity Storage Piston&#10;5. Supercritical CO2 Closed-Loop Geothermal&#10;6. Iron-Air Long-Duration Reversible Rust Cells&#10;7. Liquid Air Cryogenic Energy Storage (LAES)"
            style={{
              width: '100%',
              padding: '12px 14px',
              background: 'rgba(0, 0, 0, 0.45)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              borderRadius: 'var(--radius-sm)',
              color: '#ffffff',
              fontSize: '0.86rem',
              fontFamily: 'var(--font-mono)',
              resize: 'vertical',
              lineHeight: 1.45,
            }}
          />

          {/* Actions & Submit */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {bulkPrompt.trim() ? (
                <span style={{ color: '#38bdf8' }}>
                  Detected ~{bulkPrompt.split(/\r?\n|(?=\b\d+[\.\)]\s+)/).filter((s) => s.trim().length > 3).length} ideas in prompt
                </span>
              ) : (
                'Paste list or freeform brainstorm above'
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              {bulkPrompt && (
                <button
                  type="button"
                  onClick={() => setBulkPrompt('')}
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '0.75rem' }}
                >
                  Clear
                </button>
              )}

              <button
                id="btn-submit-bulk-ideas"
                type="button"
                disabled={!bulkPrompt.trim() || isProcessingBulk}
                onClick={handleRunBulkConfigure}
                className="btn btn-primary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
              >
                {isProcessingBulk ? (
                  <>
                    <Sparkles size={14} className="animate-spin" />
                    <span>Configuring Champions...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Auto-Configure All Agents</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Feedback message */}
          {bulkFeedback && (
            <div style={{
              marginTop: '10px',
              padding: '8px 12px',
              borderRadius: '6px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: '#34d399',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}>
              <Check size={14} />
              <span>{bulkFeedback}</span>
            </div>
          )}
        </div>
      )}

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
