export interface Agent {
  id: string;
  name: string;
  avatar: string;
  color: string;
  persona: string;          // Domain expertise & role (e.g. "Materials Scientist", "Logistics Architect")
  tone: string;             // Speaking and analytical style
  idea: string;             // Proposed idea / solution to research and defend
  factualContext: string;   // User-provided facts, empirical data, constraints, and source briefing
  isCustom?: boolean;
}

export interface ResearchDossier {
  agentId: string;
  ideaTitle: string;
  coreHypothesis: string;
  mechanisms: string[];
  empiricalPrecedents: string[];
  feasibilityScoreEst: number;
  bottlenecks: string[];
  counterMeasure: string;
  executivePitch: string;
  status: 'pending' | 'researching' | 'completed';
}

export interface JudgeRubricWeights {
  factualAccuracy: number;     // e.g. 30%
  ideaViability: number;       // e.g. 25%
  disproofEffectiveness: number;// e.g. 25%
  resilienceToDisproof: number;// e.g. 20%
}

export interface Judge {
  id: string;
  name: string;
  title: string;
  avatar: string;
  persona: string;
  philosophy: string;
  rubricWeights: JudgeRubricWeights;
  isCustom?: boolean;
}

export interface DebateConfig {
  topic: string;             // Overarching challenge or problem to solve
  topicCategory: string;
  rounds: number;            // Usually 3 (1. Pitch, 2. Disproof, 3. Defense & Counter-Disproof)
  speechLength: 'short' | 'medium' | 'deep';
  voiceEnabled: boolean;
  playbackSpeed: number;     // 1, 1.5, 2, 4
}

export interface ApiSettings {
  provider: 'mock' | 'gemini' | 'openai' | 'openrouter' | 'groq';
  apiKey: string;
  modelName: string;
}

export interface AgentMemory {
  agentId: string;
  ownSpeeches: {
    roundNumber: number;
    roundName: string;
    content: string;
    keyArguments?: string[];
  }[];
  attacksReceived: {
    fromAgentId: string;
    fromAgentName: string;
    roundNumber: number;
    contentSnippet: string;
  }[];
  establishedClaims: string[];
}

export interface DebateSpeech {
  id: string;
  agentId: string;
  roundNumber: number;
  roundName: string;
  content: string;
  timestamp: string;
  keyArguments?: string[];
  disprovingAgentId?: string;       // ID of the rival being disproved
  targetIdea?: string;              // The competitor's idea being targeted
  factualEvidenceCited?: string[];  // Concrete empirical facts/metrics cited
  claimedFlawInRival?: string;      // The fatal factual/engineering flaw exposed in the rival
  rhetoricalHighlight?: string;
}

export interface AgentScore {
  agentId: string;
  ideaTitle: string;
  factualAccuracyScore: number;      // 0 - 100 (Are facts verified and accurate?)
  ideaViabilityScore: number;        // 0 - 100 (Real-world technical & economic feasibility)
  disproofEffectivenessScore: number;// 0 - 100 (How rigorously did they expose flaws in others?)
  resilienceToDisproofScore: number; // 0 - 100 (Did their idea withstand attempts to disprove it?)
  totalScore: number;                // 0 - 100
  rank: number;
  critique: string;
  verifiedFacts: string[];
  debunkedFlaws: string[];
  survivalVerdict: 'SURVIVED DISPROOF' | 'PARTIALLY FRACTURED' | 'DEBUNKED';
  standoutQuote: string;
}

export interface DebateVerdict {
  winnerId: string;
  winningIdea: string;
  judgeName: string;
  judgeAvatar: string;
  executiveSummary: string;
  decisiveFactor: string;
  keyClashes: string[];
  scores: Record<string, AgentScore>;
  finalRemarks: string;
}

export type DebateStatus = 'idle' | 'researching' | 'debating' | 'paused' | 'judging' | 'completed';
