import type { Agent } from '../types/debate';

class SpeechService {
  private isMuted: boolean = false;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private availableVoices: SpeechSynthesisVoice[] = [];

  public get isSpeaking(): boolean {
    return this.currentUtterance !== null;
  }

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.initVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        this.initVoices();
      };
    }
  }

  private initVoices() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.availableVoices = window.speechSynthesis.getVoices();
    }
  }

  public getVoices(): SpeechSynthesisVoice[] {
    return this.availableVoices;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (muted) {
      this.stop();
    }
  }

  public stop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
  }

  public pause() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
  }

  public resume() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
  }

  public speak(
    text: string,
    agent: Agent | { name: string; id: string },
    speedMultiplier: number = 1,
    onStart?: () => void,
    onEnd?: () => void
  ): boolean {
    if (this.isMuted || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return false;
    }

    this.stop();

    // Clean text of markdown formatting for clean speech
    const cleanText = text
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/#+\s/g, '')
      .replace(/\[.*?\]\(.*?\)/g, '')
      .replace(/["""]/g, '"');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    this.currentUtterance = utterance;

    // Deterministic voice/pitch based on agent properties
    const hash = agent.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    // Vary pitch between 0.85 and 1.25
    const pitchOffset = (hash % 10) * 0.04 - 0.2;
    utterance.pitch = Math.max(0.7, Math.min(1.4, 1.0 + pitchOffset));
    
    // Rate adjusted by speed multiplier
    utterance.rate = Math.max(0.8, Math.min(2.5, 1.05 * speedMultiplier));

    // Choose voice based on language and agent index
    if (this.availableVoices.length > 0) {
      const englishVoices = this.availableVoices.filter(v => v.lang.startsWith('en'));
      const pool = englishVoices.length > 0 ? englishVoices : this.availableVoices;
      utterance.voice = pool[hash % pool.length];
    }

    utterance.onstart = () => {
      if (onStart) onStart();
    };

    utterance.onend = () => {
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      this.currentUtterance = null;
      if (onEnd) onEnd();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  }
}

export const speechService = new SpeechService();
