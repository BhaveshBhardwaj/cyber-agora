import React, { useState } from 'react';
import { X, Key, Check, Info, ShieldCheck } from 'lucide-react';
import type { ApiSettings } from '../types/debate';

interface ApiSettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: ApiSettings;
  onSave: (settings: ApiSettings) => void;
}

export const ApiSettingsModal: React.FC<ApiSettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const [provider, setProvider] = useState<ApiSettings['provider']>(settings.provider);
  const [apiKey, setApiKey] = useState<string>(settings.apiKey || '');
  const [modelName, setModelName] = useState<string>(settings.modelName || '');

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      provider,
      apiKey: apiKey.trim(),
      modelName: modelName.trim(),
    });
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 100,
      padding: '20px',
    }}>
      <div
        className="glass-panel modal-animate"
        style={{
          width: '100%',
          maxWidth: '520px',
          padding: '28px',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          background: 'rgba(14, 17, 26, 0.95)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '10px',
              background: 'rgba(99, 102, 241, 0.2)',
              border: '1px solid #6366f1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <Key size={18} color="#818cf8" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>AI Debate Engine Settings</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Choose between instant smart simulation or live LLM APIs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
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

        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Provider Selection */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>
              Execution Engine Provider
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  setProvider('mock');
                  setModelName('');
                }}
                style={{
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: provider === 'mock' ? '1px solid #10b981' : '1px solid var(--border-subtle)',
                  background: provider === 'mock' ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-surface-raised)',
                  color: provider === 'mock' ? '#34d399' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>⚡ Smart Simulation</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Zero setup, instant speed</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProvider('gemini');
                  if (!modelName) setModelName('gemini-1.5-flash');
                }}
                style={{
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: provider === 'gemini' ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                  background: provider === 'gemini' ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-surface-raised)',
                  color: provider === 'gemini' ? '#818cf8' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>Google Gemini</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Gemini 1.5 Flash / 2.0</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProvider('openai');
                  if (!modelName) setModelName('gpt-4o-mini');
                }}
                style={{
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: provider === 'openai' ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                  background: provider === 'openai' ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-surface-raised)',
                  color: provider === 'openai' ? '#818cf8' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>OpenAI</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>GPT-4o Mini / GPT-4o</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProvider('groq');
                  if (!modelName) setModelName('llama-3.3-70b-versatile');
                }}
                style={{
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: provider === 'groq' ? '1px solid #f59e0b' : '1px solid var(--border-subtle)',
                  background: provider === 'groq' ? 'rgba(245, 158, 11, 0.15)' : 'var(--bg-surface-raised)',
                  color: provider === 'groq' ? '#fbbf24' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>⚡ Groq (Ultra-Fast)</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Llama 3.3 70B / 8B</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setProvider('openrouter');
                  if (!modelName) setModelName('google/gemini-2.0-flash-exp:free');
                }}
                style={{
                  padding: '10px',
                  borderRadius: 'var(--radius-sm)',
                  border: provider === 'openrouter' ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                  background: provider === 'openrouter' ? 'rgba(99, 102, 241, 0.15)' : 'var(--bg-surface-raised)',
                  color: provider === 'openrouter' ? '#818cf8' : 'var(--text-secondary)',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                }}
              >
                <div style={{ fontWeight: 700 }}>OpenRouter</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Multi-model router</div>
              </button>
            </div>
          </div>

          {/* API Key Input (if not mock) */}
          {provider !== 'mock' ? (
            <>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  {provider.toUpperCase()} API Key *
                </label>
                <input
                  id="input-api-key"
                  type="password"
                  required
                  placeholder={`Enter your ${provider} API key...`}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'var(--bg-surface-raised)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'white',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.88rem',
                  }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.72rem', color: '#34d399', marginTop: '6px' }}>
                  <ShieldCheck size={13} />
                  <span>Stored only in your browser localStorage, never sent to external servers.</span>
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '6px' }}>
                  Model Name
                </label>
                <input
                  id="input-model-name"
                  type="text"
                  placeholder={provider === 'gemini' ? 'gemini-1.5-flash' : provider === 'groq' ? 'llama-3.3-70b-versatile' : provider === 'openai' ? 'gpt-4o-mini' : 'qwen/qwen3.8-27b'}
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'var(--bg-surface-raised)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-sm)',
                    color: 'white',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.85rem',
                  }}
                />

                {/* Quick Model Pills */}
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                    Quick Select:
                  </span>
                  {['qwen/qwen3.8-27b', 'llama-3.3-70b-versatile', 'gemini-1.5-flash', 'gpt-4o-mini'].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setModelName(m)}
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        padding: '3px 8px',
                        borderRadius: '4px',
                        background: modelName === m ? 'rgba(99, 102, 241, 0.3)' : 'rgba(255, 255, 255, 0.05)',
                        border: modelName === m ? '1px solid #6366f1' : '1px solid var(--border-subtle)',
                        color: modelName === m ? '#ffffff' : 'var(--text-secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div style={{
              padding: '14px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px',
              fontSize: '0.8rem',
              color: '#a7f3d0',
              lineHeight: 1.5,
            }}>
              <Info size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Built-in Smart Autonomous Engine is Active.</strong>
                <p style={{ marginTop: '2px', color: '#d1fae5', fontSize: '0.78rem' }}>
                  Generates context-aware back-and-forth arguments, dynamic counter-punches, cross-examinations, and full judicial scoring with no API key or network tokens required.
                </p>
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              id="btn-save-settings"
              type="submit"
              className="btn btn-primary"
            >
              <Check size={16} />
              <span>Apply Settings</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
