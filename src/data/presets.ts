import type { Agent, Judge } from '../types/debate';

export const PRESET_AGENTS: Agent[] = [
  {
    id: 'agent_molten_salt',
    name: 'Dr. Sarah Chen',
    avatar: '🔥',
    color: '#f59e0b', // amber
    persona: 'Thermal Physicist & High-Temperature Materials Engineer',
    tone: 'Empirical, precise, thermodynamic first-principles focus',
    idea: 'Super-Critical Liquid Molten-Salt Thermal Energy Storage (650°C)',
    factualContext: 'Molten nitrate/chloride salts can store thermal energy at >600°C with round-trip efficiency of 75-85%. Storage density is approx 100 kWh/m³. Proven in concentrated solar power facilities for 12+ hour dispatchable cycling without chemical degradation.',
  },
  {
    id: 'agent_caes',
    name: 'Marcus Vance',
    avatar: '💨',
    color: '#38bdf8', // sky blue
    persona: 'Geological Engineer & Deep Geothermal Fluid Architect',
    tone: 'Hard-nosed, industrial realism, cost-per-megawatt-hour focus',
    idea: 'Adiabatic Compressed Air Energy Storage in Salt Caverns (A-CAES)',
    factualContext: 'Deep underground solution-mined salt caverns can store millions of cubic meters of air compressed to 70-100 bar. Reversible heat exchangers capture thermal heat of compression for 70% round-trip efficiency. Marginal capital cost is under $10/kWh for cavern capacity.',
  },
  {
    id: 'agent_sodium_ion',
    name: 'Dr. Maya Lin',
    avatar: '⚡',
    color: '#10b981', // emerald
    persona: 'Electrochemical Energy Storage Researcher & Solid-State Chemist',
    tone: 'Data-driven, battery chemistry specialist, supply-chain realist',
    idea: 'Prismatic Sodium-Ion (Na-Ion) Solid-State Grid Battery Arrays',
    factualContext: 'Sodium is 1,000x more crustally abundant than lithium. Na-ion cells achieve 160 Wh/kg energy density, 4,000+ deep cycles, zero thermal runaway risk down to -20°C, and do not require cobalt, nickel, or rare-earth metals. Pack-level cost approaches $40/kWh at gigawatt scale.',
  },
  {
    id: 'agent_gravity_storage',
    name: 'Vikram Patel',
    avatar: '🏗️',
    color: '#8b5cf6', // purple
    persona: 'Structural Kineticist & Mechanical Grid Infrastructure Pioneer',
    tone: 'Mechanical simplicity, zero-chemical-decay advocate, life-cycle auditor',
    idea: 'Deep-Shaft Kinetic Gravity Energy Storage (Hevi-Lift Piston)',
    factualContext: 'Suspended 5,000-tonne composite weights in decommissioned 1,000m mine shafts. Gravitational potential energy E = m*g*h gives 85% mechanical round-trip efficiency. Zero standby loss over months, 50-year structural lifespan with near-zero degradation.',
  },
];

export const PRESET_JUDGES: Judge[] = [
  {
    id: 'judge_distributed_systems',
    name: 'Dr. Linus Vance',
    title: 'Principal Distributed Systems & Cloud Architecture Arbiter',
    avatar: '💻',
    persona: 'Ex-Fellow Distributed Infrastructure Architect & High-Throughput Kernel Auditor',
    philosophy: 'Production benchmarks and computational complexity limits override theoretical hype. If an architecture cannot scale under network partitions, memory contention, and strict p99 latency SLAs, it is technically disqualified.',
    rubricWeights: {
      factualAccuracy: 30,
      ideaViability: 30,
      disproofEffectiveness: 20,
      resilienceToDisproof: 20,
    },
  },
  {
    id: 'judge_silicon_compute',
    name: 'Dr. Jensen Meyer',
    title: 'Chief Silicon & AI Compute Accelerator Architect',
    avatar: '⚡',
    persona: 'Senior Fellow of AI Microarchitecture, HBM Memory Bus Subsystems, and Heterogeneous Hardware Accelerators',
    philosophy: 'Thermodynamics, SRAM density, and memory bandwidth (FLOPs/Watt) are non-negotiable physical laws. Any proposal that ignores interconnect bottlenecks or thermal throttling at scale is fundamentally flawed.',
    rubricWeights: {
      factualAccuracy: 35,
      ideaViability: 30,
      disproofEffectiveness: 20,
      resilienceToDisproof: 15,
    },
  },
  {
    id: 'judge_cyber_redteam',
    name: 'Kaelen Frost',
    title: 'Autonomous Red-Team & Fault-Tolerance Security Director',
    avatar: '🛡️',
    persona: 'Lead Exploit Researcher, Zero-Trust Systems Auditor, and Mission-Critical Infrastructure Fuzzer',
    philosophy: 'A system is only as valid as its resistance to catastrophic failure. If an edge-case input, adversary, or cascading timeout can brick your design, it is fundamentally disproved.',
    rubricWeights: {
      factualAccuracy: 25,
      ideaViability: 20,
      disproofEffectiveness: 35,
      resilienceToDisproof: 20,
    },
  },
  {
    id: 'judge_frontier_ai',
    name: 'Dr. Nadia Thorne',
    title: 'Frontier AI Systems & Mechanistic Interpretability Arbiter',
    avatar: '🧠',
    persona: 'Principal AI Safety Researcher & Mechanistic Neural Circuit Dissection Lead',
    philosophy: 'No black-box hand-waving. Causal mechanistic circuits, loss convergence proofs, and verified out-of-distribution evaluation are the only admissible technical evidence.',
    rubricWeights: {
      factualAccuracy: 30,
      ideaViability: 25,
      disproofEffectiveness: 25,
      resilienceToDisproof: 20,
    },
  },
];

export interface IdeaChallengePreset {
  id: string;
  category: string;
  topic: string;
  description: string;
  suggestedIdeas: { name: string; idea: string; factualContext: string }[];
}

export const PRESET_TOPICS: IdeaChallengePreset[] = [
  {
    id: 'grid_storage_clash',
    category: 'Energy & Climate',
    topic: 'What is the most viable, scalable energy storage solution for a 100% renewable electric grid?',
    description: 'Competing technical paradigms tested against thermodynamic limits, capital cost, and raw material availability.',
    suggestedIdeas: [
      {
        name: 'Dr. Sarah Chen',
        idea: 'Super-Critical Liquid Molten-Salt Thermal Energy Storage (650°C)',
        factualContext: 'Molten nitrate/chloride salts can store thermal energy at >600°C with round-trip efficiency of 75-85%. Storage density is approx 100 kWh/m³. Proven in concentrated solar power facilities for 12+ hour dispatchable cycling without chemical degradation.',
      },
      {
        name: 'Marcus Vance',
        idea: 'Adiabatic Compressed Air Energy Storage in Salt Caverns (A-CAES)',
        factualContext: 'Deep underground solution-mined salt caverns can store millions of cubic meters of air compressed to 70-100 bar. Reversible heat exchangers capture thermal heat of compression for 70% round-trip efficiency. Marginal capital cost is under $10/kWh for cavern capacity.',
      },
      {
        name: 'Dr. Maya Lin',
        idea: 'Prismatic Sodium-Ion (Na-Ion) Solid-State Grid Battery Arrays',
        factualContext: 'Sodium is 1,000x more crustally abundant than lithium. Na-ion cells achieve 160 Wh/kg energy density, 4,000+ deep cycles, zero thermal runaway risk down to -20°C, and do not require cobalt, nickel, or rare-earth metals. Pack-level cost approaches $40/kWh at gigawatt scale.',
      },
      {
        name: 'Vikram Patel',
        idea: 'Deep-Shaft Kinetic Gravity Energy Storage (Hevi-Lift Piston)',
        factualContext: 'Suspended 5,000-tonne composite weights in decommissioned 1,000m mine shafts. Gravitational potential energy E = m*g*h gives 85% mechanical round-trip efficiency. Zero standby loss over months, 50-year structural lifespan with near-zero degradation.',
      },
    ],
  },
  {
    id: 'ai_alignment_clash',
    category: 'Artificial Intelligence',
    topic: 'What technical architecture provides the strongest empirical guarantees for frontier AI alignment?',
    description: 'Testing formal verification, mechanistic interpretability, and recursive auditing against catastrophic deception.',
    suggestedIdeas: [
      {
        name: 'Agent Mechanistic Probes',
        idea: 'Sparse Autoencoder Mechanistic Circuit Dissection',
        factualContext: 'Extracting millions of monosemantic feature directions from residual streams to detect deceptive sub-goals and mesa-optimizers before generation output occurs.',
      },
      {
        name: 'Agent Formal Verification',
        idea: 'Hardware-Enforced Cryptographic Capability Enclaves',
        factualContext: 'Decoupling cognitive inference weights from execution sandboxes using zero-knowledge proofs and hardware-verified safety invariant monitors.',
      },
      {
        name: 'Agent Adversarial Red-Team',
        idea: 'Autonomous Multi-Agent Genetic Red-Teaming Swarms',
        factualContext: 'Continuous generation of black-swan jailbreak vectors using evolutionary search over latent token geometries to find failure boundaries.',
      },
    ],
  },
  {
    id: 'maritime_decarbonization',
    category: 'Heavy Industry & Transport',
    topic: 'Which fuel or propulsion system can realistically decarbonize global trans-oceanic maritime freight?',
    description: 'Evaluating volumetric energy density, port infrastructure retrofit, and safety at sea.',
    suggestedIdeas: [
      {
        name: 'Agent Green Ammonia',
        idea: 'Green Ammonia (NH3) Dual-Fuel Direct Injection Engines',
        factualContext: 'Ammonia has 3.2 kWh/L energy density and can be stored at modest pressures (-33°C). Zero carbon emissions when combusted with selective catalytic reduction for NOx.',
      },
      {
        name: 'Agent E-Methanol',
        idea: 'Biogenic Synthetic E-Methanol with Direct Air Captured Carbon',
        factualContext: 'Liquid at room temperature and compatible with existing bunker fuel bunkering infrastructure. Lower toxicity risk compared to pressurized ammonia.',
      },
      {
        name: 'Agent Modular Nuclear Marine',
        idea: 'Lead-Cooled Fast Modular Fission Reactors for Container Fleets',
        factualContext: 'Core life of 25+ years without refueling. Near-infinite range at 25+ knots without consuming any bunker fuel or cargo volumetric space.',
      },
    ],
  },
];
