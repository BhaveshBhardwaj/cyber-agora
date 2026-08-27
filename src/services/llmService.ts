import type {
  Agent,
  Judge,
  DebateSpeech,
  DebateVerdict,
  ApiSettings,
  AgentMemory,
  ResearchDossier,
} from '../types/debate';
import {
  generateMockSpeech,
  generateMockVerdict,
  generateMockResearch,
  parseMockBulkIdeas,
} from '../data/mockDebateEngine';

export async function generateResearchWithLLM(
  apiSettings: ApiSettings,
  agent: Agent,
  globalChallenge?: string
): Promise<ResearchDossier> {
  if (apiSettings.provider === 'mock' || !apiSettings.apiKey?.trim()) {
    return generateMockResearch(agent, globalChallenge);
  }

  const ideaTitle = agent.idea?.trim() || `${agent.name}'s Proposed Solution`;
  const contextSubject = globalChallenge || 'the overarching challenge';

  const prompt = `You are an elite scientific/technical researcher roleplaying as "${agent.name}".
Expertise: ${agent.persona}
Analytical Style: ${agent.tone}

YOUR PROPOSED IDEA / SOLUTION:
"${ideaTitle}"

USER-PROVIDED FACTUAL BRIEFING & DATA:
"${agent.factualContext || 'Rely on first-principles physics and empirical data.'}"

CHALLENGE DOMAIN:
"${contextSubject}"

TASK:
Conduct in-depth fact-based research on your assigned idea. You must strictly adhere to empirical facts, scientific principles, and economic reality.
Formulate:
1. "coreHypothesis": Problem-solution statement anchored in empirical reality.
2. "mechanisms": Array of 3 concrete physical, chemical, or operational mechanisms.
3. "empiricalPrecedents": Array of 3 real-world verified benchmarks, laws of physics, or historical precedent data.
4. "feasibilityScoreEst": Integer 60-98 estimating realistic real-world feasibility.
5. "bottlenecks": Array of 2 critical failure vulnerabilities that rivals might attempt to disprove.
6. "counterMeasure": Factual strategy to prevent these failure modes.
7. "executivePitch": A punchy, authoritative 2-sentence pitch for this idea.

Respond ONLY with valid JSON:
{
  "coreHypothesis": "...",
  "mechanisms": ["...", "...", "..."],
  "empiricalPrecedents": ["...", "...", "..."],
  "feasibilityScoreEst": 86,
  "bottlenecks": ["...", "..."],
  "counterMeasure": "...",
  "executivePitch": "..."
}`;

  try {
    let rawText = '';
    if (apiSettings.provider === 'gemini') {
      const model = apiSettings.modelName || 'gemini-1.5-flash';
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiSettings.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (!res.ok) throw new Error(`Gemini API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else {
      let endpoint = 'https://api.openai.com/v1/chat/completions';
      let defaultModel = 'gpt-4o-mini';

      if (apiSettings.provider === 'openrouter') {
        endpoint = 'https://openrouter.ai/api/v1/chat/completions';
        defaultModel = 'qwen/qwen3.8-27b';
      } else if (apiSettings.provider === 'groq') {
        endpoint = 'https://api.groq.com/openai/v1/chat/completions';
        defaultModel = apiSettings.modelName?.includes('qwen') ? apiSettings.modelName : 'llama-3.3-70b-versatile';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiSettings.apiKey}`,
        },
        body: JSON.stringify({
          model: apiSettings.modelName || defaultModel,
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' },
        }),
      });
      if (!res.ok) throw new Error(`LLM API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    }

    const parsed = JSON.parse(rawText);
    return {
      agentId: agent.id,
      ideaTitle,
      coreHypothesis: parsed.coreHypothesis || `Optimal pathway for ${contextSubject}`,
      mechanisms: parsed.mechanisms || ['Primary architectural layer', 'Process efficiency loop', 'Scalable modular unit'],
      empiricalPrecedents: parsed.empiricalPrecedents || ['Verified benchmark in pilot facility'],
      feasibilityScoreEst: typeof parsed.feasibilityScoreEst === 'number' ? parsed.feasibilityScoreEst : 85,
      bottlenecks: parsed.bottlenecks || ['Capital expenditure intensity', 'Cyclic wear'],
      counterMeasure: parsed.counterMeasure || 'Closed-loop modular redundancy',
      executivePitch: parsed.executivePitch || `"${ideaTitle}" satisfies all empirical constraints.`,
      status: 'completed',
    };
  } catch (err) {
    console.warn('Live research LLM call failed, falling back to mock:', err);
    return generateMockResearch(agent, globalChallenge);
  }
}

export async function generateSpeechWithLLM(
  apiSettings: ApiSettings,
  topic: string,
  roundNumber: number,
  agent: Agent,
  allAgents: Agent[],
  previousSpeeches: DebateSpeech[],
  agentMemory?: AgentMemory,
  dossier?: ResearchDossier
): Promise<DebateSpeech> {
  if (apiSettings.provider === 'mock' || !apiSettings.apiKey?.trim()) {
    return generateMockSpeech({
      topic,
      roundNumber,
      agent,
      allAgents,
      previousSpeeches,
      agentMemory,
      dossier,
    });
  }

  const rivalAgents = allAgents.filter((a) => a.id !== agent.id);

  const memoryContext = agentMemory
    ? `
=== YOUR ONGOING DIALECTICAL MEMORY ===
${agentMemory.ownSpeeches.length > 0 ? `Your previous statements:
${agentMemory.ownSpeeches.map((s) => `- [Round ${s.roundNumber}]: "${s.content.slice(0, 160)}..."`).join('\n')}` : '- (Opening turn)'}

${agentMemory.attacksReceived.length > 0 ? `ATTACKS / DISPROOF ATTEMPTS DIRECTED AT YOUR IDEA BY RIVALS:
${agentMemory.attacksReceived.map((a) => `- ${a.fromAgentName} challenged you in Round ${a.roundNumber}: "${a.contentSnippet}"`).join('\n')}
MANDATORY: Defend your idea against this specific attack using hard facts before counter-attacking!` : ''}
`
    : '';

  const roundInstructions =
    roundNumber === 1
      ? `ROUND 1: IDEA PITCH & FACTUAL FOUNDATION
Present your idea ("${agent.idea}") clearly. Quote verified data from your factual briefing ("${agent.factualContext}"). Prove why it works in the real world.`
      : roundNumber === 2
      ? `ROUND 2: ADVERSARIAL DISPROOF
Choose one specific rival agent's idea from the competitors list below. CITE REAL FACTS, physics, thermodynamic limits, or economic constraints to PROVE their idea has a fatal flaw and will fail in practice.`
      : `ROUND 3: DEFENSE & COUNTER-DISPROOF
Defend your idea against the attacks you received from opponents. Explain with facts why their criticism was flawed, and demonstrate why your idea survives while theirs collapses under scrutiny.`;

  const prompt = `You are roleplaying as "${agent.name}", a top domain expert in a high-stakes scientific & technical idea arena.
Domain Expertise: ${agent.persona}
Analytical Tone: ${agent.tone}

THE OVERARCHING CHALLENGE: "${topic}"

YOUR PROPOSED IDEA:
"${agent.idea}"

YOUR FACTUAL BRIEFING & DATA:
"${agent.factualContext}"

${memoryContext}

COMPETITOR AGENTS & THEIR IDEAS:
${rivalAgents.map((r) => `- ID: ${r.id} | Name: ${r.name} | Proposed Idea: "${r.idea}" | Factual Background: ${r.factualContext.slice(0, 100)}...`).join('\n')}

FULL TRANSCRIPT SO FAR:
${previousSpeeches.length === 0 ? '(No previous speeches yet - you are opening)' : previousSpeeches.map((s) => `[Round ${s.roundNumber} - ${allAgents.find((a) => a.id === s.agentId)?.name || 'Speaker'} on "${allAgents.find((a) => a.id === s.agentId)?.idea}"]: \n${s.content}`).join('\n---\n')}

TASK:
${roundInstructions}

Keep speech between 120 and 200 words. Speak with rigorous technical and empirical authority.
Respond strictly in JSON format:
{
  "content": "your speech text",
  "keyArguments": ["key point 1", "key point 2"],
  "disprovingAgentId": "ID of rival agent you attacked/disproved (in round 2 or 3), or null",
  "targetIdea": "Idea of rival agent targeted, or null",
  "factualEvidenceCited": ["concrete fact/metric 1", "concrete fact/metric 2"],
  "claimedFlawInRival": "the fatal flaw you exposed in the rival's idea, or null",
  "rhetoricalHighlight": "one punchy, memorable quote from your speech"
}`;

  try {
    let rawText = '';
    if (apiSettings.provider === 'gemini') {
      const model = apiSettings.modelName || 'gemini-1.5-flash';
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiSettings.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (!res.ok) throw new Error(`Gemini API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else {
      let endpoint = 'https://api.openai.com/v1/chat/completions';
      let defaultModel = 'gpt-4o-mini';

      if (apiSettings.provider === 'openrouter') {
        endpoint = 'https://openrouter.ai/api/v1/chat/completions';
        defaultModel = 'qwen/qwen3.8-27b';
      } else if (apiSettings.provider === 'groq') {
        endpoint = 'https://api.groq.com/openai/v1/chat/completions';
        defaultModel = apiSettings.modelName?.includes('qwen') ? apiSettings.modelName : 'llama-3.3-70b-versatile';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiSettings.apiKey}`,
        },
        body: JSON.stringify({
          model: apiSettings.modelName || defaultModel,
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' },
        }),
      });
      if (!res.ok) throw new Error(`LLM API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    }

    const parsed = JSON.parse(rawText);
    return {
      id: `speech-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      agentId: agent.id,
      roundNumber,
      roundName:
        roundNumber === 1
          ? 'Idea Proposal & Factual Foundation'
          : roundNumber === 2
          ? 'Adversarial Disproof & Fact-Check Clash'
          : 'Defense & Counter-Disproof',
      content: parsed.content || 'My proposal is anchored in empirical reality.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      keyArguments: parsed.keyArguments || ['Defended core physical mechanisms'],
      disprovingAgentId: parsed.disprovingAgentId || undefined,
      targetIdea: parsed.targetIdea || undefined,
      factualEvidenceCited: parsed.factualEvidenceCited || [agent.factualContext.slice(0, 80)],
      claimedFlawInRival: parsed.claimedFlawInRival || undefined,
      rhetoricalHighlight: parsed.rhetoricalHighlight || parsed.content.slice(0, 80),
    };
  } catch (err) {
    console.warn('Live speech LLM call failed, falling back to mock:', err);
    return generateMockSpeech({
      topic,
      roundNumber,
      agent,
      allAgents,
      previousSpeeches,
      agentMemory,
      dossier,
    });
  }
}

export async function generateVerdictWithLLM(
  apiSettings: ApiSettings,
  topic: string,
  agents: Agent[],
  judge: Judge,
  speeches: DebateSpeech[],
  dossiers?: Record<string, ResearchDossier>
): Promise<DebateVerdict> {
  if (apiSettings.provider === 'mock' || !apiSettings.apiKey?.trim()) {
    return generateMockVerdict(topic, agents, judge, speeches, dossiers);
  }

  const dossiersSummary = dossiers
    ? `
RESEARCH DOSSIERS FOR EACH IDEA:
${Object.values(dossiers)
  .map((d) => {
    const a = agents.find((ag) => ag.id === d.agentId);
    return `=== ${a?.name} | IDEA: "${d.ideaTitle}" ===
- Core Hypothesis: ${d.coreHypothesis}
- Mechanisms: ${d.mechanisms.join('; ')}
- Feasibility Estimate: ${d.feasibilityScoreEst}/100
- Bottlenecks: ${d.bottlenecks.join('; ')}
- Counter-Measure: ${d.counterMeasure}
- Executive Pitch: ${d.executivePitch}
`;
  })
  .join('\n')}
`
    : '';

  const prompt = `You are roleplaying as the supreme impartial fact-checking tribunal judge "${judge.name}" (${judge.title}).
Judge Philosophy: ${judge.philosophy}
Rubric Weights: Factual Accuracy (${judge.rubricWeights.factualAccuracy}%), Real-World Viability (${judge.rubricWeights.ideaViability}%), Disproof Effectiveness (${judge.rubricWeights.disproofEffectiveness}%), Resilience to Disproof (${judge.rubricWeights.resilienceToDisproof}%)

CHALLENGE PROBLEM: "${topic}"

COMPETING AGENTS & THEIR ASSIGNED IDEAS:
${agents.map((a) => `- ID: ${a.id} | Name: ${a.name} | Idea: "${a.idea}" | Factual Briefing: "${a.factualContext}"`).join('\n')}

${dossiersSummary}

FULL ADVERSARIAL DEBATE TRANSCRIPT:
${speeches.length > 0 ? speeches.map((s) => `[Round ${s.roundNumber} - ${agents.find((a) => a.id === s.agentId)?.name || 'Debater'} on "${agents.find((a) => a.id === s.agentId)?.idea}"]:\n${s.content}\n(Evidence cited: ${s.factualEvidenceCited?.join('; ') || 'None'})`).join('\n\n') : '(Evaluate based on research briefs)'}

TASK:
1. Conduct an empirical fact-checking audit of all arguments and claims made.
2. Determine which ideas survived disproof, which were partially fractured, and which were debunked by physical/economic limits.
3. Score each agent (0-100) on:
   - factualAccuracyScore: Did they cite real, accurate facts?
   - ideaViabilityScore: Does their solution actually work under real engineering/economic constraints?
   - disproofEffectivenessScore: Did their attacks against rivals expose true flaws?
   - resilienceToDisproofScore: Did their idea successfully repel attacks from competitors?
   - totalScore: Weighted total.
4. Rank all agents from Rank 1 down to Rank ${agents.length}.
5. Assign a survivalVerdict to each: "SURVIVED DISPROOF", "PARTIALLY FRACTURED", or "DEBUNKED".
6. Select the decisive winner (winnerId) whose proposal is ranked #1.
7. Explain the decisive factor that allowed the winning idea to withstand all attempts to disprove it.

Respond strictly in JSON format:
{
  "winnerId": "ID of winning agent",
  "winningIdea": "Title of winning idea",
  "executiveSummary": "Detailed fact-check tribunal report explaining the overall evaluation and why the winner won",
  "decisiveFactor": "The specific empirical fact, thermodynamic proof, or economic resilience that clinched the win",
  "keyClashes": ["clash 1", "clash 2"],
  "scores": {
    ${agents
      .map(
        (a) => `"${a.id}": {
      "agentId": "${a.id}",
      "ideaTitle": "${a.idea}",
      "factualAccuracyScore": 92,
      "ideaViabilityScore": 88,
      "disproofEffectivenessScore": 85,
      "resilienceToDisproofScore": 90,
      "totalScore": 89,
      "rank": 1,
      "critique": "detailed factual critique of this proposal",
      "verifiedFacts": ["verified fact 1", "verified fact 2"],
      "debunkedFlaws": ["flaw or bottleneck identified"],
      "survivalVerdict": "SURVIVED DISPROOF",
      "standoutQuote": "best quote"
    }`
      )
      .join(',\n    ')}
  },
  "finalRemarks": "Arbiter parting statement"
}`;

  try {
    let rawText = '';
    if (apiSettings.provider === 'gemini') {
      const model = apiSettings.modelName || 'gemini-1.5-flash';
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiSettings.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (!res.ok) throw new Error(`Gemini API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else {
      let endpoint = 'https://api.openai.com/v1/chat/completions';
      let defaultModel = 'gpt-4o-mini';

      if (apiSettings.provider === 'openrouter') {
        endpoint = 'https://openrouter.ai/api/v1/chat/completions';
        defaultModel = 'qwen/qwen3.8-27b';
      } else if (apiSettings.provider === 'groq') {
        endpoint = 'https://api.groq.com/openai/v1/chat/completions';
        defaultModel = apiSettings.modelName?.includes('qwen') ? apiSettings.modelName : 'llama-3.3-70b-versatile';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiSettings.apiKey}`,
        },
        body: JSON.stringify({
          model: apiSettings.modelName || defaultModel,
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' },
        }),
      });
      if (!res.ok) throw new Error(`LLM API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    }

    const parsed = JSON.parse(rawText);
    const winnerId = parsed.winnerId || agents[0].id;
    const winnerAgent = agents.find((a) => a.id === winnerId) || agents[0];

    return {
      winnerId,
      winningIdea: parsed.winningIdea || winnerAgent.idea,
      judgeName: judge.name,
      judgeAvatar: judge.avatar,
      executiveSummary: parsed.executiveSummary || 'The tribunal completed exhaustive fact-checking.',
      decisiveFactor: parsed.decisiveFactor || 'Superior empirical accuracy and resilience against disproof.',
      keyClashes: parsed.keyClashes || ['Thermodynamic feasibility vs Scaling friction', 'Capital cost vs Raw material abundance'],
      scores: parsed.scores || {},
      finalRemarks: parsed.finalRemarks || 'Fact-checking tribunal adjourned.',
    };
  } catch (err) {
    console.warn('Live Judge LLM call failed, falling back to mock:', err);
    return generateMockVerdict(topic, agents, judge, speeches, dossiers);
  }
}

export async function parseBulkIdeasWithLLM(
  apiSettings: ApiSettings,
  promptText: string
): Promise<Agent[]> {
  if (apiSettings.provider === 'mock' || !apiSettings.apiKey?.trim()) {
    return parseMockBulkIdeas(promptText);
  }

  const prompt = `You are a high-level technical orchestrator for an adversarial multi-agent debate arena.
The user entered a single prompt with multiple proposed ideas/solutions:
"${promptText}"

TASK:
Extract all distinct ideas (e.g. 5 to 10 ideas) from this prompt.
For each idea, configure a dedicated, highly specialized technical champion agent:
1. "name": Authoritative technical name (e.g. "Dr. Marcus Vance", "Aria Thorne", or a title-prefixed name).
2. "avatar": A single fitting emoji (e.g. 🔥, ⚡, 💨, 🏗️, 🔬, 🧠, ⚙️, 🛡️, 🌐, 💎, 🚀, 🧪, 🔋, 🛰️).
3. "color": Hex color string (e.g. "#f59e0b", "#38bdf8", "#10b981", "#8b5cf6", "#ec4899", "#06b6d4", "#f43f5e", "#84cc16").
4. "persona": Technical domain expertise (e.g. "Lead Thermodynamicist", "Distributed Systems Architect").
5. "tone": Speaking/analytical style (e.g. "Empirical first-principles, quantitative").
6. "idea": The clean, exact technical title of the proposal.
7. "factualContext": 2 to 3 sentences of empirical data, physical laws, conversion efficiencies, or cost targets to ground their arguments in real-world facts.

Respond STRICTLY in JSON format:
{
  "agents": [
    {
      "name": "Dr. Sarah Chen",
      "avatar": "🔥",
      "color": "#f59e0b",
      "persona": "Lead Thermodynamicist",
      "tone": "Empirical first-principles, quantitative",
      "idea": "Molten-Salt Thermal Energy Storage (650°C)",
      "factualContext": "Molten nitrate/chloride salts store thermal energy at >600°C with 75-85% round-trip efficiency. Tested extensively in CSP plants."
    }
  ]
}`;

  try {
    let rawText = '';
    if (apiSettings.provider === 'gemini') {
      const model = apiSettings.modelName || 'gemini-1.5-flash';
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiSettings.apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (!res.ok) throw new Error(`Gemini API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else {
      let endpoint = 'https://api.openai.com/v1/chat/completions';
      let defaultModel = 'gpt-4o-mini';

      if (apiSettings.provider === 'openrouter') {
        endpoint = 'https://openrouter.ai/api/v1/chat/completions';
        defaultModel = 'qwen/qwen3.8-27b';
      } else if (apiSettings.provider === 'groq') {
        endpoint = 'https://api.groq.com/openai/v1/chat/completions';
        defaultModel = apiSettings.modelName?.includes('qwen') ? apiSettings.modelName : 'llama-3.3-70b-versatile';
      }

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiSettings.apiKey}`,
        },
        body: JSON.stringify({
          model: apiSettings.modelName || defaultModel,
          messages: [{ role: 'user', content: prompt }],
          response_format: { type: 'json_object' },
        }),
      });
      if (!res.ok) throw new Error(`LLM API error: ${res.statusText}`);
      const data = await res.json();
      rawText = data.choices?.[0]?.message?.content || '';
    }

    const parsed = JSON.parse(rawText);
    if (parsed.agents && Array.isArray(parsed.agents) && parsed.agents.length > 0) {
      return parsed.agents.map((a: any, idx: number) => ({
        id: `bulk-champion-${Date.now()}-${idx + 1}`,
        name: a.name || `Champion ${idx + 1}`,
        avatar: a.avatar || '🔬',
        color: a.color || '#38bdf8',
        persona: a.persona || 'Technical Domain Specialist',
        tone: a.tone || 'Empirical, analytical',
        idea: a.idea || 'Technical Solution',
        factualContext: a.factualContext || 'Rely on first-principles physics and empirical data.',
        isCustom: true,
      }));
    }
    return parseMockBulkIdeas(promptText);
  } catch (err) {
    console.warn('Bulk ideas LLM call failed, falling back to mock parser:', err);
    return parseMockBulkIdeas(promptText);
  }
}

