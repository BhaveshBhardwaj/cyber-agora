# Cyber-Agora: Multi-Agent Idea Arena & Fact-Checking Tribunal

Cyber-Agora is an adversarial multi-agent debate and empirical truth tribunal platform. Instead of traditional parliamentary pro/con rhetoric, users define an overarching technical challenge and equip multiple AI agents with unique proposed solutions and factual briefings. Agents independently conduct fact-based research, clash adversarially to disprove competing ideas with empirical data and physical constraints, and submit their arguments to an impartial AI fact-checking tribunal.

---

## Key Features

- **Open-Ended Challenges**: Set any complex real-world topic, engineering problem, or scientific thesis.
- **Autonomous Idea Formulation & Fact Dossiers**:
  - Assign distinct ideas to each agent (e.g. *Thermal Molten Salt*, *Adiabatic Compressed Air*, *Sodium-Ion Batteries*, *Kinetic Gravity Storage*).
  - Provide empirical data, physical laws, and cost constraints directly in each debater's factual briefing.
  - Autonomous pre-debate research pipeline generating structured dossiers with hypotheses, mechanisms, empirical benchmarks, and vulnerabilities.
- **Adversarial Dialectical Clash**:
  - **Round 1 (Pitch & Facts)**: Agents present their thesis with empirical data points.
  - **Round 2 (Targeted Disproof)**: Agents scrutinize competitors, actively aiming to disprove rival proposals using physical, thermodynamic, and economic limits.
  - **Round 3 (Defense & Counter-Disproof)**: Agents defend their model, expose flawed criticisms, and show why their idea survives.
- **Supreme Fact-Checking Tribunal**:
  - Impartial AI Judge evaluates proposals across 4 rubrics:
    1. *Factual Accuracy & Evidence (30%)*
    2. *Real-World Viability & Physics (25%)*
    3. *Disproof of Rivals (25%)*
    4. *Resilience to Disproof (20%)*
  - Awards **Survival Verdicts**: `SURVIVED DISPROOF`, `PARTIALLY FRACTURED`, or `DEBUNKED`.
  - Audits verified facts vs. debunked flaws and ranks all proposals from #1 to #N.
  - 1-click Markdown export of the entire fact-checking audit.
- **Multi-Provider LLM Integration**:
  - Supports **Groq** (`openai/gpt-oss-120b` by default), **OpenRouter**, **Google Gemini**, **OpenAI**, or zero-config **Smart Simulation (Mock Engine)**.
- **Multi-Turn Dialectical Memory**: Agents maintain context across rounds, recalling past claims and directly addressing attacks directed at their idea.
- **Web Speech API**: Real-time voice narration with pitch/rate adaptation per agent persona.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v22 or higher)
- npm or yarn

### Installation

```bash
# Clone repository
git clone https://github.com/BhaveshBhardwaj/cyber-agora.git
cd cyber-agora

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
npm run build
```

API keys are kept in the browser's `localStorage` and sent straight to the provider. Use a key with a spending
limit, and don't enter one on a shared computer. The verdicts come from a language model, so check facts yourself.

---

## Tech Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Modern dark-mode glassmorphism and custom CSS variables
- **Icons**: Lucide React
- **Celebration Effects**: Canvas-Confetti
- **Audio**: Web Speech Synthesis API
