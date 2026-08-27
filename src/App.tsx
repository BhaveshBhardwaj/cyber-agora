import { useState, useEffect, useRef, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { TopicSelector } from './components/TopicSelector';
import { AgentRoster } from './components/AgentRoster';
import { DebateStage } from './components/DebateStage';
import { ResearchStage } from './components/ResearchStage';
import { TranscriptFeed } from './components/TranscriptFeed';
import { DebateControls } from './components/DebateControls';
import { JudgeVerdict } from './components/JudgeVerdict';
import { AgentModal } from './components/AgentModal';
import { JudgeModal } from './components/JudgeModal';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import { GuideModal } from './components/GuideModal';

import type {
  Agent,
  Judge,
  DebateConfig,
  ApiSettings,
  DebateStatus,
  DebateSpeech,
  DebateVerdict,
  AgentMemory,
  ResearchDossier,
} from './types/debate';

import type { IdeaChallengePreset } from './data/presets';
import { PRESET_AGENTS, PRESET_JUDGES, PRESET_TOPICS } from './data/presets';
import { generateSpeechWithLLM, generateVerdictWithLLM, generateResearchWithLLM, parseBulkIdeasWithLLM } from './services/llmService';
import { speechService } from './services/speechService';

export function App() {
  // 1. Initial State
  const [agents, setAgents] = useState<Agent[]>([
    PRESET_AGENTS[0], // Dr. Sarah Chen (Molten Salt)
    PRESET_AGENTS[1], // Marcus Vance (A-CAES)
    PRESET_AGENTS[2], // Dr. Maya Lin (Na-Ion)
    PRESET_AGENTS[3], // Vikram Patel (Gravity)
  ]);

  const [selectedJudge, setSelectedJudge] = useState<Judge>(PRESET_JUDGES[0]);

  const [config, setConfig] = useState<DebateConfig>({
    topic: PRESET_TOPICS[0].topic,
    topicCategory: PRESET_TOPICS[0].category,
    rounds: 3,
    speechLength: 'medium',
    voiceEnabled: false,
    playbackSpeed: 1,
  });

  const [apiSettings, setApiSettings] = useState<ApiSettings>(() => {
    try {
      const saved = localStorage.getItem('cyber_agora_api_settings');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      provider: 'mock',
      apiKey: '',
      modelName: '',
    };
  });

  const [status, setStatus] = useState<DebateStatus>('idle');
  const [currentRound, setCurrentRound] = useState<number>(1);
  const [currentAgentIndex, setCurrentAgentIndex] = useState<number>(0);
  const [speeches, setSpeeches] = useState<DebateSpeech[]>([]);
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isSpeakingVoice, setIsSpeakingVoice] = useState<boolean>(false);
  const [verdict, setVerdict] = useState<DebateVerdict | null>(null);
  const [agentMemories, setAgentMemories] = useState<Record<string, AgentMemory>>({});
  const [dossiers, setDossiers] = useState<Record<string, ResearchDossier>>({});
  const [isResearching, setIsResearching] = useState<boolean>(false);
  const [activeResearchAgentId, setActiveResearchAgentId] = useState<string | null>(null);

  // Modals
  const [isAgentModalOpen, setIsAgentModalOpen] = useState<boolean>(false);
  const [editingAgent, setEditingAgent] = useState<Agent | null>(null);
  const [isJudgeModalOpen, setIsJudgeModalOpen] = useState<boolean>(false);
  const [isApiSettingsOpen, setIsApiSettingsOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);

  const handleSaveJudge = (updatedJudge: Judge) => {
    setSelectedJudge(updatedJudge);
    selectedJudgeRef.current = updatedJudge;
  };

  // Refs for tracking execution state without stale closures
  const statusRef = useRef<DebateStatus>(status);
  statusRef.current = status;

  const speechesRef = useRef<DebateSpeech[]>(speeches);
  speechesRef.current = speeches;

  const currentRoundRef = useRef<number>(currentRound);
  currentRoundRef.current = currentRound;

  const currentAgentIndexRef = useRef<number>(currentAgentIndex);
  currentAgentIndexRef.current = currentAgentIndex;

  const configRef = useRef<DebateConfig>(config);
  configRef.current = config;

  const agentsRef = useRef<Agent[]>(agents);
  agentsRef.current = agents;

  const selectedJudgeRef = useRef<Judge>(selectedJudge);
  selectedJudgeRef.current = selectedJudge;

  const apiSettingsRef = useRef<ApiSettings>(apiSettings);
  apiSettingsRef.current = apiSettings;

  const agentMemoriesRef = useRef<Record<string, AgentMemory>>(agentMemories);
  agentMemoriesRef.current = agentMemories;

  const dossiersRef = useRef<Record<string, ResearchDossier>>(dossiers);
  dossiersRef.current = dossiers;

  // Sync voiceEnabled with speechService
  useEffect(() => {
    speechService.setMuted(!config.voiceEnabled);
  }, [config.voiceEnabled]);

  // Save API settings to localStorage
  const handleSaveApiSettings = (newSettings: ApiSettings) => {
    setApiSettings(newSettings);
    try {
      localStorage.setItem('cyber_agora_api_settings', JSON.stringify(newSettings));
    } catch {
      // ignore
    }
  };

  // Agent Roster Operations
  const handleAddPreset = (preset: Agent) => {
    if (!agents.some((a) => a.id === preset.id)) {
      setAgents((prev) => [...prev, preset]);
    }
  };

  const handleOpenAddCustom = () => {
    setEditingAgent(null);
    setIsAgentModalOpen(true);
  };

  const handleOpenEditAgent = (agent: Agent) => {
    setEditingAgent(agent);
    setIsAgentModalOpen(true);
  };

  const handleSaveAgent = (savedAgent: Agent) => {
    setAgents((prev) => {
      const exists = prev.some((a) => a.id === savedAgent.id);
      if (exists) {
        return prev.map((a) => (a.id === savedAgent.id ? savedAgent : a));
      }
      return [...prev, savedAgent];
    });
  };

  const handleRemoveAgent = (id: string) => {
    if (agents.length <= 2) return;
    setAgents((prev) => prev.filter((a) => a.id !== id));
  };

  const handleUpdateAgentIdea = (agentId: string, idea: string) => {
    setAgents((prev) => prev.map((a) => (a.id === agentId ? { ...a, idea } : a)));
  };

  const handleUpdateAgentFacts = (agentId: string, factualContext: string) => {
    setAgents((prev) => prev.map((a) => (a.id === agentId ? { ...a, factualContext } : a)));
  };

  const handleSelectPresetTopic = (preset: IdeaChallengePreset) => {
    if (preset.suggestedIdeas && preset.suggestedIdeas.length > 0) {
      const newAgents: Agent[] = preset.suggestedIdeas.map((s, idx) => ({
        id: `champion-${idx + 1}`,
        name: s.name,
        avatar: idx === 0 ? '🔥' : idx === 1 ? '💨' : idx === 2 ? '⚡' : '🏗️',
        color: idx === 0 ? '#f59e0b' : idx === 1 ? '#38bdf8' : idx === 2 ? '#10b981' : '#8b5cf6',
        persona: 'Empirical Domain Specialist',
        tone: 'Technical, empirical first-principles',
        idea: s.idea,
        factualContext: s.factualContext,
      }));
      setAgents(newAgents);
    }
  };

  const handleAutoBrainstormIdeas = () => {
    const preset = PRESET_TOPICS.find((c) =>
      c.topic.toLowerCase().includes(config.topic.toLowerCase().slice(0, 15))
    ) || PRESET_TOPICS[0];

    setAgents((prev) =>
      prev.map((a, idx) => {
        const suggested = preset.suggestedIdeas[idx % preset.suggestedIdeas.length];
        return {
          ...a,
          name: suggested.name,
          idea: suggested.idea,
          factualContext: suggested.factualContext,
        };
      })
    );
  };

  const handleBulkConfigureAgents = async (promptText: string) => {
    try {
      const generated = await parseBulkIdeasWithLLM(apiSettingsRef.current, promptText);
      if (generated && generated.length > 0) {
        setAgents(generated);
        agentsRef.current = generated;
        setDossiers({});
        dossiersRef.current = {};
        setSpeeches([]);
        speechesRef.current = [];
        setVerdict(null);
      }
    } catch (err) {
      console.error('Bulk configuration error:', err);
    }
  };

  const handleStartResearch = async () => {
    if (agents.length === 0) return;
    setStatus('researching');
    setIsResearching(true);

    const currentMems = { ...agentMemoriesRef.current };
    const updatedDossiers = { ...dossiersRef.current };

    for (const agent of agentsRef.current) {
      setActiveResearchAgentId(agent.id);
      try {
        const dossier = await generateResearchWithLLM(
          apiSettingsRef.current,
          agent,
          configRef.current.topic
        );
        updatedDossiers[agent.id] = dossier;
        setDossiers({ ...updatedDossiers });
        dossiersRef.current = { ...updatedDossiers };

        // Seed agent memory with their researched brief
        if (!currentMems[agent.id]) {
          currentMems[agent.id] = {
            agentId: agent.id,
            ownSpeeches: [],
            attacksReceived: [],
            establishedClaims: [dossier.executivePitch, ...dossier.mechanisms],
          };
        } else {
          currentMems[agent.id].establishedClaims.push(dossier.executivePitch, ...dossier.mechanisms);
        }
        setAgentMemories({ ...currentMems });
        agentMemoriesRef.current = { ...currentMems };
      } catch (err) {
        console.error(`Research error for ${agent.name}:`, err);
      }
    }

    setActiveResearchAgentId(null);
    setIsResearching(false);
    setStatus('idle');
  };

  // Conclude Debate and Run Tribunal Deliberation
  const concludeDebate = useCallback(async (finalSpeeches: DebateSpeech[]) => {
    setStatus('judging');
    setActiveAgentId(null);
    setIsSpeakingVoice(false);
    speechService.stop();

    try {
      const judgeVerdict = await generateVerdictWithLLM(
        apiSettingsRef.current,
        configRef.current.topic,
        agentsRef.current,
        selectedJudgeRef.current,
        finalSpeeches,
        dossiersRef.current
      );
      setVerdict(judgeVerdict);
      setStatus('completed');
    } catch (err) {
      console.error('Tribunal scoring error:', err);
      setStatus('completed');
    }
  }, []);

  // Execute a single turn
  const executeTurn = useCallback(async (isManualStep: boolean = false): Promise<boolean> => {
    const round = currentRoundRef.current;
    const agentIdx = currentAgentIndexRef.current;
    const currentAgents = agentsRef.current;
    const currentConfig = configRef.current;

    if (agentIdx >= currentAgents.length) {
      // Round completed, advance to next round
      if (round < currentConfig.rounds) {
        const nextRound = round + 1;
        setCurrentRound(nextRound);
        currentRoundRef.current = nextRound;
        setCurrentAgentIndex(0);
        currentAgentIndexRef.current = 0;
        return executeTurn(isManualStep);
      } else {
        // Debate completed
        await concludeDebate(speechesRef.current);
        return false;
      }
    }

    const speaker = currentAgents[agentIdx];
    setActiveAgentId(speaker.id);
    setIsGenerating(true);

    const speakerMemory = agentMemoriesRef.current[speaker.id] || {
      agentId: speaker.id,
      ownSpeeches: [],
      attacksReceived: [],
      establishedClaims: speaker.factualContext ? [speaker.factualContext] : [],
    };

    try {
      const speech = await generateSpeechWithLLM(
        apiSettingsRef.current,
        currentConfig.topic,
        round,
        speaker,
        currentAgents,
        speechesRef.current,
        speakerMemory,
        dossiersRef.current[speaker.id]
      );

      // Record in agent memory for continuous context across rounds
      const updatedMems = { ...agentMemoriesRef.current };
      if (!updatedMems[speaker.id]) {
        updatedMems[speaker.id] = { ...speakerMemory };
      }
      updatedMems[speaker.id].ownSpeeches.push({
        roundNumber: round,
        roundName: speech.roundName,
        content: speech.content,
        keyArguments: speech.keyArguments,
      });
      if (speech.keyArguments) {
        updatedMems[speaker.id].establishedClaims.push(...speech.keyArguments);
      }
      if (speech.disprovingAgentId && updatedMems[speech.disprovingAgentId]) {
        updatedMems[speech.disprovingAgentId].attacksReceived.push({
          fromAgentId: speaker.id,
          fromAgentName: speaker.name,
          roundNumber: round,
          contentSnippet: speech.claimedFlawInRival || speech.rhetoricalHighlight || speech.content.slice(0, 100),
        });
      }
      setAgentMemories(updatedMems);
      agentMemoriesRef.current = updatedMems;

      const newSpeeches = [...speechesRef.current, speech];
      setSpeeches(newSpeeches);
      speechesRef.current = newSpeeches;
      setIsGenerating(false);

      // Handle speech voice synthesis
      if (currentConfig.voiceEnabled) {
        setIsSpeakingVoice(true);
        await new Promise<void>((resolve) => {
          speechService.speak(
            speech.content,
            speaker,
            currentConfig.playbackSpeed,
            () => setIsSpeakingVoice(true),
            () => {
              setIsSpeakingVoice(false);
              resolve();
            }
          );
        });
      } else {
        const pauseDelay = Math.max(400, 1200 / currentConfig.playbackSpeed);
        await new Promise((res) => setTimeout(res, pauseDelay));
      }

      // Check if user paused during generation
      if (statusRef.current === 'paused' && !isManualStep) {
        return false;
      }

      // Increment agent index
      const nextAgentIdx = agentIdx + 1;
      setCurrentAgentIndex(nextAgentIdx);
      currentAgentIndexRef.current = nextAgentIdx;

      // Check if this round ended
      if (nextAgentIdx >= currentAgents.length) {
        if (round < currentConfig.rounds) {
          const nextRound = round + 1;
          setCurrentRound(nextRound);
          currentRoundRef.current = nextRound;
          setCurrentAgentIndex(0);
          currentAgentIndexRef.current = 0;
        } else {
          // Finished all rounds!
          await concludeDebate(newSpeeches);
          return false;
        }
      }

      return true;
    } catch (err) {
      console.error('Turn generation error:', err);
      setIsGenerating(false);
      return false;
    }
  }, [concludeDebate]);

  // Main debate loop effect
  useEffect(() => {
    let isActive = true;

    const runLoop = async () => {
      if (status === 'debating') {
        const canContinue = await executeTurn(false);
        if (isActive && canContinue && statusRef.current === 'debating') {
          runLoop();
        }
      }
    };

    if (status === 'debating') {
      runLoop();
    }

    return () => {
      isActive = false;
    };
  }, [status, executeTurn]);

  const initAgentMemories = (currentAgents: Agent[]) => {
    const mems: Record<string, AgentMemory> = {};
    currentAgents.forEach((a) => {
      mems[a.id] = {
        agentId: a.id,
        ownSpeeches: [],
        attacksReceived: [],
        establishedClaims: a.factualContext ? [a.factualContext] : [],
      };
    });
    setAgentMemories(mems);
    agentMemoriesRef.current = mems;
  };

  // Controls Handlers
  const handleStartDebate = () => {
    if (agents.length < 2) return;
    initAgentMemories(agents);
    setSpeeches([]);
    speechesRef.current = [];
    setVerdict(null);
    setCurrentRound(1);
    currentRoundRef.current = 1;
    setCurrentAgentIndex(0);
    currentAgentIndexRef.current = 0;
    setStatus('debating');

    // Smoothly scroll down so the debate floor and live transcript are in view
    setTimeout(() => {
      document.getElementById('arena-controls-anchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const handlePauseDebate = () => {
    setStatus('paused');
    speechService.pause();
    setIsSpeakingVoice(false);
  };

  const handleResumeDebate = () => {
    setStatus('debating');
    speechService.resume();
  };

  const handleStepTurn = async () => {
    if (status === 'idle') {
      handleStartDebate();
      return;
    }
    setStatus('paused');
    await executeTurn(true);
  };

  const handleSkipToVerdict = async () => {
    setStatus('judging');
    speechService.stop();
    setIsSpeakingVoice(false);
    setIsGenerating(false);

    // Fast generate all remaining speeches while preserving agent memory
    let allSpeeches = [...speechesRef.current];
    let r = currentRoundRef.current;
    let idx = currentAgentIndexRef.current;

    while (r <= configRef.current.rounds) {
      while (idx < agentsRef.current.length) {
        const speaker = agentsRef.current[idx];
        const speakerMemory = agentMemoriesRef.current[speaker.id] || {
          agentId: speaker.id,
          ownSpeeches: [],
          attacksReceived: [],
          establishedClaims: speaker.factualContext ? [speaker.factualContext] : [],
        };
        const speech = await generateSpeechWithLLM(
          apiSettingsRef.current,
          configRef.current.topic,
          r,
          speaker,
          agentsRef.current,
          allSpeeches,
          speakerMemory,
          dossiersRef.current[speaker.id]
        );
        allSpeeches = [...allSpeeches, speech];

        const updatedMems = { ...agentMemoriesRef.current };
        if (!updatedMems[speaker.id]) {
          updatedMems[speaker.id] = { ...speakerMemory };
        }
        updatedMems[speaker.id].ownSpeeches.push({
          roundNumber: r,
          roundName: speech.roundName,
          content: speech.content,
          keyArguments: speech.keyArguments,
        });
        if (speech.keyArguments) {
          updatedMems[speaker.id].establishedClaims.push(...speech.keyArguments);
        }
        if (speech.disprovingAgentId && updatedMems[speech.disprovingAgentId]) {
          updatedMems[speech.disprovingAgentId].attacksReceived.push({
            fromAgentId: speaker.id,
            fromAgentName: speaker.name,
            roundNumber: r,
            contentSnippet: speech.claimedFlawInRival || speech.rhetoricalHighlight || speech.content.slice(0, 100),
          });
        }
        setAgentMemories(updatedMems);
        agentMemoriesRef.current = updatedMems;

        idx++;
      }
      idx = 0;
      r++;
    }

    setSpeeches(allSpeeches);
    speechesRef.current = allSpeeches;
    setCurrentRound(configRef.current.rounds);
    setCurrentAgentIndex(agentsRef.current.length);

    await concludeDebate(allSpeeches);
  };

  const handleResetArena = () => {
    speechService.stop();
    setStatus('idle');
    setCurrentRound(1);
    currentRoundRef.current = 1;
    setCurrentAgentIndex(0);
    currentAgentIndexRef.current = 0;
    setSpeeches([]);
    speechesRef.current = [];
    setVerdict(null);
    setActiveAgentId(null);
    setIsGenerating(false);
    setIsSpeakingVoice(false);
    setAgentMemories({});
    agentMemoriesRef.current = {};
    setDossiers({});
    dossiersRef.current = {};
    setIsResearching(false);
    setActiveResearchAgentId(null);
  };

  const totalExpectedSpeeches = agents.length * config.rounds;
  const isDebateActive = status === 'debating' || status === 'paused' || status === 'judging' || status === 'researching';
  const activeAgent = agents.find((a) => a.id === activeAgentId) || null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation */}
      <Navbar
        status={status}
        currentRound={currentRound}
        totalRounds={config.rounds}
        apiSettings={apiSettings}
        onOpenSettings={() => setIsApiSettingsOpen(true)}
        onReset={handleResetArena}
        onOpenInfo={() => setIsGuideOpen(true)}
      />

      {/* Main Content Arena */}
      <main style={{
        flex: 1,
        width: '100%',
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '24px 20px 80px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}>
        {/* If Verdict is ready, show Verdict Screen prominent on top */}
        {verdict && status === 'completed' && (
          <JudgeVerdict
            verdict={verdict}
            agents={agents}
            speeches={speeches}
            topic={config.topic}
            onRestart={handleResetArena}
          />
        )}

        {/* Autonomous Research Stage */}
        <ResearchStage
          agents={agents}
          dossiers={dossiers}
          isResearching={isResearching}
          activeResearchAgentId={activeResearchAgentId}
          onStartResearch={handleStartResearch}
          canStart={agents.length >= 2}
        />

        {/* Central Debate Stage & Podium Colosseum */}
        <DebateStage
          agents={agents}
          activeAgentId={activeAgentId}
          currentRound={currentRound}
          totalRounds={config.rounds}
          topic={config.topic}
          judge={selectedJudge}
          isSpeakingVoice={isSpeakingVoice}
          status={status}
        />

        {/* HUD Controls Bar */}
        <div id="arena-controls-anchor">
          <DebateControls
            status={status}
            currentSpeechIndex={speeches.length}
            totalExpectedSpeeches={totalExpectedSpeeches}
            onStart={handleStartDebate}
            onPause={handlePauseDebate}
            onResume={handleResumeDebate}
            onStep={handleStepTurn}
            onSkipToVerdict={handleSkipToVerdict}
            onReset={handleResetArena}
            canStart={agents.length >= 2}
          />
        </div>

        {/* Middle Dual-Column: Transcript Feed & Arena Configurator */}
        <div
          className="dual-column-layout"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.4fr) minmax(0, 1fr)',
            gap: '24px',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Live Transcript Feed */}
          <div>
            <TranscriptFeed
              speeches={speeches}
              agents={agents}
              isGenerating={isGenerating}
              activeAgent={activeAgent}
              playbackSpeed={config.playbackSpeed}
            />
          </div>

          {/* Right Column: Debater Roster & Topic Configurator */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <TopicSelector
              config={config}
              onChangeConfig={(newCfg) => setConfig((prev) => ({ ...prev, ...newCfg }))}
              selectedJudge={selectedJudge}
              onSelectJudge={setSelectedJudge}
              onSelectPresetTopic={handleSelectPresetTopic}
              onOpenJudgeModal={() => setIsJudgeModalOpen(true)}
              isDebateActive={isDebateActive}
            />

            <AgentRoster
              agents={agents}
              onAddCustom={handleOpenAddCustom}
              onEditAgent={handleOpenEditAgent}
              onRemoveAgent={handleRemoveAgent}
              onAddPreset={handleAddPreset}
              onUpdateAgentIdea={handleUpdateAgentIdea}
              onUpdateAgentFacts={handleUpdateAgentFacts}
              onAutoBrainstorm={handleAutoBrainstormIdeas}
              onBulkConfigureAgents={handleBulkConfigureAgents}
              isDebateActive={isDebateActive}
            />
          </div>
        </div>
      </main>

      {/* Modals */}
      <AgentModal
        isOpen={isAgentModalOpen}
        onClose={() => setIsAgentModalOpen(false)}
        onSave={handleSaveAgent}
        initialAgent={editingAgent}
      />

      <JudgeModal
        isOpen={isJudgeModalOpen}
        onClose={() => setIsJudgeModalOpen(false)}
        currentJudge={selectedJudge}
        onSaveJudge={handleSaveJudge}
      />

      <ApiSettingsModal
        isOpen={isApiSettingsOpen}
        onClose={() => setIsApiSettingsOpen(false)}
        settings={apiSettings}
        onSave={handleSaveApiSettings}
      />

      <GuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}

export default App;
