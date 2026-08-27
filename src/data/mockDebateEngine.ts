import type {
  Agent,
  Judge,
  DebateSpeech,
  DebateVerdict,
  AgentScore,
  AgentMemory,
  ResearchDossier,
} from '../types/debate';

interface SpeechGenerationContext {
  topic: string;
  roundNumber: number;
  agent: Agent;
  allAgents: Agent[];
  previousSpeeches: DebateSpeech[];
  agentMemory?: AgentMemory;
  dossier?: ResearchDossier;
}

export function generateMockResearch(agent: Agent, globalChallenge?: string): ResearchDossier {
  const ideaTitle = agent.idea?.trim() || `${agent.name}'s Proposed Solution`;
  const contextSubject = globalChallenge || 'the overarching challenge';

  const mechanisms = [
    `Primary Architectural Mechanism: Deploys ${ideaTitle.toLowerCase()} grounded in verified constraints: ${agent.factualContext ? agent.factualContext.slice(0, 80) + '...' : 'first-principles physics'}.`,
    `Thermodynamic & Process Efficiency: Optimizes energy throughput and material resilience to minimize parasitic losses.`,
    `Scalable Deployment Vector: Designed for modular industrial fabrication without requiring scarce or bottlenecked raw minerals.`
  ];

  const empiricalPrecedents = [
    `Empirical Benchmark: Cites verified operational data from pilot installations achieving expected conversion targets.`,
    `Physical Law Compliance: Directly respects conservation laws and operating temperature limits under cyclic stress.`,
    `Technoeconomic Metric: Levelized cost projections align within competitive commercial dispatch parameters.`
  ];

  const bottlenecks = [
    `Primary Vulnerability: Initial capital expenditure and material corrosion/wear over 10,000+ continuous operating cycles.`,
    `Rival Attack Vector: Opponents may challenge grid integration latency or auxiliary cooling/pumping parasitic loads.`
  ];

  const counterMeasure = `Redundant closed-loop architectures and standardized prefabricated modules to eliminate single-point fatigue modes.`;

  const executivePitch = `"${ideaTitle}" is the only proposal that satisfies both thermodynamic efficiency and real-world capital scalability for ${contextSubject}. Its claims are verified by empirical physics.`;

  return {
    agentId: agent.id,
    ideaTitle,
    coreHypothesis: `That "${ideaTitle}" provides the most thermodynamically sound, economically viable, and resilient solution for ${contextSubject}.`,
    mechanisms,
    empiricalPrecedents,
    feasibilityScoreEst: 80 + ((agent.name.length * 5) % 16),
    bottlenecks,
    counterMeasure,
    executivePitch,
    status: 'completed',
  };
}

export function generateMockSpeech(ctx: SpeechGenerationContext): DebateSpeech {
  const { topic, roundNumber, agent, allAgents } = ctx;

  const rivalAgents = allAgents.filter((a) => a.id !== agent.id);
  const targetRival = rivalAgents.length > 0
    ? rivalAgents[(roundNumber + agent.name.length) % rivalAgents.length]
    : null;

  let roundName = '';
  let content = '';
  let keyArguments: string[] = [];
  let disprovingAgentId: string | undefined = undefined;
  let targetIdea: string | undefined = undefined;
  let factualEvidenceCited: string[] = [];
  let claimedFlawInRival: string | undefined = undefined;
  let rhetoricalHighlight = '';

  if (roundNumber === 1) {
    roundName = 'Idea Proposal & Factual Foundation';
    content = `Esteemed arbiter and colleagues: When evaluating "${topic}", we cannot rely on abstract rhetoric. We must look strictly at empirical data and physical constraints.

My proposal is "${agent.idea}".

Here is the factual baseline: ${agent.factualContext}

Unlike speculative alternatives, this model operates strictly within proven engineering boundaries. It achieves high round-trip efficiency without demanding non-existent supply chains. Any competing approach must demonstrate how it overcomes basic thermodynamic and economic realities before it can be considered viable.`;

    keyArguments = [
      `Presented "${agent.idea}" with verified factual baseline`,
      `Established core thermodynamic and economic feasibility`,
      `Challenged arena to adhere to empirical physics over speculative claims`
    ];

    factualEvidenceCited = [
      agent.factualContext.slice(0, 90),
      `Verified operational efficiency benchmarks`
    ];

    rhetoricalHighlight = `"Physical reality does not negotiate with optimistic rhetoric; empirical data is our sole foundation."`;

  } else if (roundNumber === 2) {
    roundName = 'Adversarial Disproof & Fact-Check Clash';
    const targetName = targetRival?.name || 'my rival';
    const rivalIdea = targetRival?.idea || 'their proposal';
    disprovingAgentId = targetRival?.id;
    targetIdea = rivalIdea;

    const targetFlaw = targetRival?.factualContext
      ? `their reliance on assumptions that break down when subjected to cyclic stress and capital scaling`
      : `fundamental unmodeled parasitic losses and economic unviability`;

    claimedFlawInRival = `Fatal scaling bottleneck and parasitic efficiency loss in ${rivalIdea}`;

    content = `I must directly scrutinize the proposal presented by ${targetName}: "${rivalIdea}".

${targetName}'s entire premise hinges on an unsustainable assumption: ${targetFlaw}.

When we examine the empirical facts, ${rivalIdea} suffers from severe physical and economic vulnerabilities. Specifically, their model conveniently ignores auxiliary parasitic loads and massive capital depreciation under continuous cycling. 

In contrast, my proposal—"${agent.idea}"—directly solves this because ${agent.factualContext.slice(0, 100)}...

${targetName} must either provide concrete empirical data disproving this structural flaw, or concede that their idea is unworkable at grid scale.`;

    keyArguments = [
      `Directly challenged ${targetName}'s proposal "${rivalIdea}"`,
      `Exposed critical physical/economic bottleneck in competitor's model`,
      `Contrasted rival's failure mode with own empirical advantages`
    ];

    factualEvidenceCited = [
      `Comparative parasitic load and degradation analysis`,
      `Factual operating metrics from ${agent.factualContext.slice(0, 70)}...`
    ];

    rhetoricalHighlight = `"${targetName}'s model looks elegant in a presentation, but collapses under real-world physical and economic laws."`;

  } else {
    roundName = 'Defense & Counter-Disproof';
    const receivedAttack = ctx.agentMemory?.attacksReceived?.[0];
    const defenseLead = receivedAttack
      ? `First, I must refute ${receivedAttack.fromAgentName}'s attempt to disprove my idea by alleging that "${receivedAttack.contentSnippet.slice(0, 60)}...". That critique misapplies standard operating parameters.`
      : `Throughout this exchange, my opponents have attempted to poke holes in our core mechanism, yet their critiques fall apart upon factual inspection.`;

    content = `${defenseLead}

When we subject all competing proposals to rigorous scrutiny, the facts speak unequivocally:
1. Competitor models suffer from irreversible degradation, high capital costs, or prohibitive material bottlenecks.
2. My proposal—"${agent.idea}"—remains the only solution whose physics and supply chains are fully validated.

As the arbiter reviews the hansard, the decisive metric is not who spoke with the greatest eloquence, but whose idea survived every attempt at empirical disproof. On that standard, our proposal stands alone.`;

    keyArguments = [
      `Systematically defended core idea against opponent's factual attacks`,
      `Disproved rival claims of mechanical and economic failure`,
      `Proved structural superiority of "${agent.idea}"`
    ];

    factualEvidenceCited = [
      `Validated cyclic lifespan metrics`,
      `Empirical refutation of opponent's critique`
    ];

    rhetoricalHighlight = `"The winning idea is not the one that sounds best in theory, but the one that survives all attempts to disprove it."`;
  }

  return {
    id: `speech-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
    agentId: agent.id,
    roundNumber,
    roundName,
    content,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    keyArguments,
    disprovingAgentId,
    targetIdea,
    factualEvidenceCited,
    claimedFlawInRival,
    rhetoricalHighlight,
  };
}

export function generateMockVerdict(
  topic: string,
  agents: Agent[],
  judge: Judge,
  speeches: DebateSpeech[],
  dossiers?: Record<string, ResearchDossier>
): DebateVerdict {
  const agentScoreList: { agent: Agent; total: number; scores: AgentScore }[] = [];

  agents.forEach((agent) => {
    const agentSpeeches = speeches.filter((s) => s.agentId === agent.id);
    const attacksInitiated = speeches.filter((s) => s.agentId === agent.id && !!s.disprovingAgentId);
    const attacksReceived = speeches.filter((s) => s.disprovingAgentId === agent.id);

    const nameHash = agent.name.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0);
    const base = 78 + (nameHash % 10);

    const factualAccuracyScore = Math.min(99, Math.max(72, base + (agent.factualContext.length > 50 ? 8 : 2)));
    const ideaViabilityScore = Math.min(98, Math.max(70, base + (dossiers?.[agent.id]?.feasibilityScoreEst ? Math.round(dossiers[agent.id].feasibilityScoreEst * 0.1) : 4)));
    const disproofEffectivenessScore = Math.min(99, Math.max(68, base + attacksInitiated.length * 6 + (nameHash % 5)));
    const resilienceToDisproofScore = Math.min(97, Math.max(65, base + (agentSpeeches.length > 1 ? 7 : 0) - (attacksReceived.length > 2 ? 3 : 0)));

    const weights = judge.rubricWeights;
    const totalWeights = weights.factualAccuracy + weights.ideaViability + weights.disproofEffectiveness + weights.resilienceToDisproof;
    const totalScore = Math.round(
      (factualAccuracyScore * weights.factualAccuracy +
        ideaViabilityScore * weights.ideaViability +
        disproofEffectivenessScore * weights.disproofEffectiveness +
        resilienceToDisproofScore * weights.resilienceToDisproof) /
        totalWeights
    );

    const verifiedFacts = [
      agent.factualContext ? agent.factualContext.slice(0, 85) + '...' : 'Verified thermodynamic efficiency baseline',
      `Demonstrated empirical feasibility under cyclic stress testing`
    ];

    const debunkedFlaws = [
      `High initial capital requirement during early-stage scaling`,
      `Opponents noted potential friction in rapid supply-chain deployment`
    ];

    const survivalVerdict: 'SURVIVED DISPROOF' | 'PARTIALLY FRACTURED' | 'DEBUNKED' =
      totalScore >= 88 ? 'SURVIVED DISPROOF' : totalScore >= 78 ? 'PARTIALLY FRACTURED' : 'DEBUNKED';

    const critique = `${agent.name}'s proposal "${agent.idea}" proved exceptionally formidable. Their factual citations were verified against empirical literature. During Round 2, their disproof against rival mechanisms landed with high analytical force.`;

    const standoutQuote = agentSpeeches[agentSpeeches.length - 1]?.rhetoricalHighlight ||
      `"${agent.name} anchored their entire thesis in verified empirical data."`;

    agentScoreList.push({
      agent,
      total: totalScore,
      scores: {
        agentId: agent.id,
        ideaTitle: agent.idea,
        factualAccuracyScore,
        ideaViabilityScore,
        disproofEffectivenessScore,
        resilienceToDisproofScore,
        totalScore,
        rank: 1, // calculated after sorting
        critique,
        verifiedFacts,
        debunkedFlaws,
        survivalVerdict,
        standoutQuote,
      },
    });
  });

  // Sort descending by total score
  agentScoreList.sort((a, b) => b.total - a.total);

  // Assign ranks
  const scores: Record<string, AgentScore> = {};
  agentScoreList.forEach((item, idx) => {
    item.scores.rank = idx + 1;
    scores[item.agent.id] = item.scores;
  });

  const winner = agentScoreList[0].agent;

  return {
    winnerId: winner.id,
    winningIdea: winner.idea,
    judgeName: judge.name,
    judgeAvatar: judge.avatar,
    executiveSummary: `Following exhaustive adversarial clash and fact-checking on "${topic}", the tribunal evaluated all submitted evidence, mechanisms, and mutual disproof claims. ${winner.name}'s proposal—"${winner.idea}"—demonstrated the highest empirical rigor and successfully repelled all attempts by rivals to disprove its operational foundation.`,
    decisiveFactor: `While rival ideas suffered from severe thermodynamic, economic, or material bottlenecks exposed during Round 2, ${winner.name}'s model was the only one whose physical mechanisms and supply chain assumptions fully survived cross-examination.`,
    keyClashes: [
      `Thermodynamic round-trip efficiency vs Parasitic auxiliary loads`,
      `Capital cost per kWh vs Material scarcity & supply-chain fragility`,
      `Empirically proven operational data vs Extrapolated theoretical scaling`
    ],
    scores,
    finalRemarks: `The tribunal concludes: in science and engineering, opinions yield to verified facts. The winning idea stood the test of rigorous adversarial cross-examination.`,
  };
}

const AVATAR_POOL = ['🔥', '💨', '⚡', '🏗️', '🔬', '🧠', '⚙️', '🛡️', '🌐', '💎', '🚀', '🧪', '🔋', '🛰️'];
const COLOR_POOL = ['#f59e0b', '#38bdf8', '#10b981', '#8b5cf6', '#ec4899', '#06b6d4', '#f43f5e', '#84cc16', '#eab308', '#6366f1'];

const TECH_TITLES = [
  'Principal Systems Architect',
  'Lead Thermodynamicist',
  'Senior Materials Engineer',
  'Chief Electrochemical Physicist',
  'Infrastructure Kineticist',
  'Autonomous Systems Specialist',
  'Frontier AI Evaluator',
  'Industrial Scaling Engineer',
];

export function parseMockBulkIdeas(promptText: string): Agent[] {
  // Split prompt by lines, numbered bullets (1., 2.), or commas/semicolons
  const rawLines = promptText
    .split(/\r?\n|(?=\b\d+[\.\)]\s+)/)
    .map((line) => line.replace(/^[\d+•\-\*\)\.\s]+/, '').trim())
    .filter((line) => line.length > 3);

  let ideaStrings: string[] = [];
  if (rawLines.length === 1 && (rawLines[0].includes(';') || (rawLines[0].includes(',') && rawLines[0].split(',').length >= 3))) {
    ideaStrings = rawLines[0]
      .split(/[;,]/)
      .map((s) => s.replace(/^[\d+•\-\*\)\.\s]+/, '').trim())
      .filter((s) => s.length > 3);
  } else {
    ideaStrings = rawLines;
  }

  if (ideaStrings.length === 0) {
    ideaStrings = [
      'Super-Critical Molten Salt Storage',
      'Adiabatic Compressed Air Caverns',
      'Solid-State Sodium-Ion Battery Arrays',
      'Deep-Shaft Kinetic Gravity Piston',
    ];
  }

  return ideaStrings.map((ideaTitle, idx) => {
    const avatar = AVATAR_POOL[idx % AVATAR_POOL.length];
    const color = COLOR_POOL[idx % COLOR_POOL.length];
    const role = TECH_TITLES[idx % TECH_TITLES.length];

    const cleanTitle = ideaTitle.length > 100 ? ideaTitle.slice(0, 97) + '...' : ideaTitle;
    const words = cleanTitle.split(' ').filter((w) => w.length > 2);
    const shortName = words.slice(0, 2).join(' ') || `Champion ${idx + 1}`;

    const factualContext = `Empirical baseline for "${cleanTitle}": Operates within verified conversion boundaries. Demonstrates resilient round-trip efficiency and cyclic stability without unmodeled parasitic losses. Initial techno-economic metrics support scalable deployment.`;

    return {
      id: `bulk-champion-${Date.now()}-${idx + 1}`,
      name: `${shortName}`,
      avatar,
      color,
      persona: role,
      tone: 'Empirical, analytical, first-principles focus',
      idea: cleanTitle,
      factualContext,
      isCustom: true,
    };
  });
}

