import React, { useState } from 'react';
import { BookOpen, Sparkles, Sliders, Volume2, VolumeX, Scale, Settings } from 'lucide-react';
import type { DebateConfig, Judge } from '../types/debate';
import type { IdeaChallengePreset } from '../data/presets';
import { PRESET_TOPICS, PRESET_JUDGES } from '../data/presets';

interface TopicSelectorProps {
  config: DebateConfig;
  onChangeConfig: (newConfig: Partial<DebateConfig>) => void;
  selectedJudge: Judge;
  onSelectJudge: (judge: Judge) => void;
  onSelectPresetTopic?: (preset: IdeaChallengePreset) => void;
  onOpenJudgeModal: () => void;
  isDebateActive: boolean;
}

export const TopicSelector: React.FC<TopicSelectorProps> = ({
  config,
  onChangeConfig,
  selectedJudge,
  onSelectJudge,
  onSelectPresetTopic,
  onOpenJudgeModal,
  isDebateActive,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);

  const categories = ['All', ...Array.from(new Set(PRESET_TOPICS.map((t) => t.category)))];

  const filteredTopics = selectedCategory === 'All'
    ? PRESET_TOPICS
    : PRESET_TOPICS.filter((t) => t.category === selectedCategory);

  const handleSelectPresetTopic = (preset: IdeaChallengePreset) => {
    setIsCustomMode(false);
    onChangeConfig({
      topic: preset.topic,
      topicCategory: preset.category,
    });
    if (onSelectPresetTopic) {
      onSelectPresetTopic(preset);
    }
  };

  return (
    <section className="glass-panel" style={{ padding: '24px', width: '100%' }}>
      {/* Section Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        marginBottom: '18px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={20} color="#6366f1" />
          <h2 style={{ fontSize: '1.25rem' }}>Debate Motion & Tribunal Rules</h2>
        </div>

        {/* Custom vs Preset toggle */}
        {!isDebateActive && (
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              id="btn-tab-preset-topics"
              className={`btn btn-sm ${!isCustomMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setIsCustomMode(false)}
            >
              Preset Motions
            </button>
            <button
              id="btn-tab-custom-topic"
              className={`btn btn-sm ${isCustomMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setIsCustomMode(true)}
            >
              <Sparkles size={14} />
              Custom Motion
            </button>
          </div>
        )}
      </div>

      {/* Preset Topics View */}
      {!isCustomMode ? (
        <div style={{ marginBottom: '20px' }}>
          {/* Category Filter Pills */}
          {!isDebateActive && (
            <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '8px', marginBottom: '14px' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '0.78rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                    border: selectedCategory === cat ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                    background: selectedCategory === cat ? 'rgba(99, 102, 241, 0.25)' : 'var(--bg-surface-raised)',
                    color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {/* Topics Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '12px',
            maxHeight: isDebateActive ? 'auto' : '220px',
            overflowY: isDebateActive ? 'visible' : 'auto',
            paddingRight: '4px',
          }}>
            {filteredTopics.map((item) => {
              const isSelected = config.topic === item.topic;
              return (
                <div
                  key={item.id}
                  onClick={() => !isDebateActive && handleSelectPresetTopic(item)}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    background: isSelected ? 'rgba(99, 102, 241, 0.16)' : 'var(--bg-surface-raised)',
                    border: isSelected ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                    cursor: isDebateActive ? 'default' : 'pointer',
                    transition: 'all 0.18s ease',
                  }}
                >
                  <span style={{
                    fontSize: '0.7rem',
                    color: '#818cf8',
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                  }}>
                    {item.category}
                  </span>
                  <p style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: isSelected ? '#ffffff' : 'var(--text-primary)',
                    marginTop: '4px',
                    lineHeight: 1.35,
                  }}>
                    "{item.topic}"
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Custom Topic Input View */
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Enter Custom Debate Motion / Proposition:
          </label>
          <textarea
            id="custom-topic-textarea"
            rows={2}
            disabled={isDebateActive}
            placeholder="e.g., Resolved: That humanity should prioritize developing decentralized governance over nation-state authority..."
            value={config.topic}
            onChange={(e) => onChangeConfig({ topic: e.target.value, topicCategory: 'Custom' })}
            style={{
              width: '100%',
              padding: '12px 14px',
              background: 'var(--bg-surface-raised)',
              border: '1px solid #6366f1',
              borderRadius: 'var(--radius-md)',
              color: 'white',
              fontSize: '0.95rem',
              fontFamily: 'var(--font-body)',
              resize: 'vertical',
            }}
          />
        </div>
      )}

      {/* Arena Parameters Row: Rounds, Speed, Speech Synthesis, Judge */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '16px',
        paddingTop: '16px',
        borderTop: '1px solid var(--border-subtle)',
      }}>
        {/* Rounds Setting */}
        <div>
          <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            <Sliders size={14} />
            Debate Rounds: <strong>{config.rounds} Rounds</strong>
          </label>
          <div style={{ display: 'flex', gap: '6px' }}>
            {[1, 2, 3, 4].map((r) => (
              <button
                key={r}
                type="button"
                disabled={isDebateActive}
                onClick={() => onChangeConfig({ rounds: r })}
                className={`btn btn-sm ${config.rounds === r ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1, padding: '6px 0', fontSize: '0.8rem' }}
              >
                {r} {r === 1 ? 'Round' : 'Rounds'}
              </button>
            ))}
          </div>
          <span style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            {config.rounds === 1 && 'Opening Theses only'}
            {config.rounds === 2 && 'Opening + Cross-Fire Rebuttals'}
            {config.rounds === 3 && 'Opening + Rebuttals + Deep Clashes'}
            {config.rounds === 4 && 'Full 4-Round Championship Format'}
          </span>
        </div>

        {/* Speed & Audio */}
        <div>
          <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            Speech Audio & Pacing
          </label>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              id="btn-toggle-voice"
              type="button"
              onClick={() => onChangeConfig({ voiceEnabled: !config.voiceEnabled })}
              className={`btn btn-sm ${config.voiceEnabled ? 'btn-primary' : 'btn-secondary'}`}
              style={{ flex: 1 }}
              title="Speak arguments with browser voice synthesis"
            >
              {config.voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
              <span>{config.voiceEnabled ? 'Voice ON' : 'Voice Muted'}</span>
            </button>

            {/* Speed Selector */}
            <div style={{ display: 'flex', gap: '4px' }}>
              {[1, 2, 4].map((speed) => (
                <button
                  key={speed}
                  type="button"
                  onClick={() => onChangeConfig({ playbackSpeed: speed })}
                  className={`btn btn-sm ${config.playbackSpeed === speed ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ padding: '6px 8px', fontSize: '0.75rem' }}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Presiding Judge Agent Picker & Configurator */}
        <div style={{
          padding: '14px',
          borderRadius: 'var(--radius-md)',
          background: 'rgba(245, 158, 11, 0.05)',
          border: '1px solid rgba(245, 158, 11, 0.25)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: '#fbbf24', fontWeight: 700 }}>
              <Scale size={15} color="#f59e0b" />
              Presiding Tech Arbiter & Rules
            </label>
            <button
              id="btn-edit-judge-attributes"
              type="button"
              disabled={isDebateActive}
              onClick={onOpenJudgeModal}
              className="btn btn-secondary btn-sm"
              style={{ padding: '3px 8px', fontSize: '0.72rem', display: 'flex', alignItems: 'center', gap: '4px' }}
              title="Edit Judge Persona, Philosophy & Rubric Weights"
            >
              <Settings size={12} />
              <span>Configure Attributes</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '6px' }}>
            {PRESET_JUDGES.map((judge) => {
              const isSelected = selectedJudge.id === judge.id;
              return (
                <button
                  key={judge.id}
                  type="button"
                  disabled={isDebateActive}
                  onClick={() => onSelectJudge(judge)}
                  style={{
                    flex: 1,
                    padding: '8px 4px',
                    borderRadius: 'var(--radius-sm)',
                    background: isSelected ? 'rgba(245, 158, 11, 0.25)' : 'var(--bg-surface-raised)',
                    border: isSelected ? '1px solid #f59e0b' : '1px solid var(--border-subtle)',
                    color: isSelected ? '#fcd34d' : 'var(--text-secondary)',
                    cursor: isDebateActive ? 'default' : 'pointer',
                    fontSize: '0.85rem',
                    textAlign: 'center',
                    transition: 'all 0.15s ease',
                  }}
                  title={`${judge.name}: ${judge.philosophy}`}
                >
                  <div style={{ fontSize: '1.25rem' }}>{judge.avatar}</div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {judge.name.split(' ')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Judge Profile Banner */}
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '4px' }}>
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#fef08a' }}>
                {selectedJudge.avatar} {selectedJudge.name}: {selectedJudge.title}
              </span>
              <span style={{ fontSize: '0.68rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                {selectedJudge.isCustom ? 'CUSTOM ATTRIBUTES' : 'TECH PRESET'}
              </span>
            </div>

            <p style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '2px', lineHeight: 1.35, fontStyle: 'italic' }}>
              "{selectedJudge.philosophy.slice(0, 140)}..."
            </p>

            {/* Rubric Weights Mini Pills */}
            <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', marginTop: '6px' }}>
              <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(56, 189, 248, 0.12)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.25)' }}>
                Accuracy: {selectedJudge.rubricWeights.factualAccuracy}%
              </span>
              <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.12)', color: '#34d399', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
                Viability: {selectedJudge.rubricWeights.ideaViability}%
              </span>
              <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(168, 85, 247, 0.12)', color: '#c084fc', border: '1px solid rgba(168, 85, 247, 0.25)' }}>
                Disproof: {selectedJudge.rubricWeights.disproofEffectiveness}%
              </span>
              <span style={{ fontSize: '0.65rem', padding: '1px 6px', borderRadius: '4px', background: 'rgba(245, 158, 11, 0.12)', color: '#fbbf24', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
                Resilience: {selectedJudge.rubricWeights.resilienceToDisproof}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
