// Resume content as markdown string ("left || right" renders as a two-column row)
export const resumeMarkdown = `# ROHAN SHARMA

+91 8552866471 | hello@rohan.sh | [rohan.sh](https://rohan.sh) | [LinkedIn](https://linkedin.com/in/rohansx) | [GitHub](https://github.com/rohansx) | [Twitter](https://x.com/rohansxd)

## Summary

AI engineer with 3+ years building production LLM systems: agentic platforms with MCP and tool calling, real-time voice agents and RAG. Founding full-stack engineer at a voice-AI startup; works across Python and TypeScript.

## Experience

**Utkrusht AI** || Apr 2026 – Present
*AI Builder - II* || *Remote*

- **Agentic task builder.** Built a conversational interface that turns a plain-language use case into an executable multi-step agent task, cutting task authoring from ~1 day of engineering effort to under 30 minutes; 100+ tasks generated since launch.
- **Tool and MCP calling with guardrails.** Integrated 12+ external tools and MCP servers, with human-in-the-loop confirmation on every side-effectful step.
- **Run observability.** Built traces, automatic retries and failure-mode surfacing; ~70% of transient failures now self-recover and “why did my task do this” support queries dropped ~40%.
- **Agentic migration.** Driving the platform's move from hardcoded workflows to LLM-driven planning and tool use; 6 of 15 core workflows migrated so far.
- **Live-traffic replay.** Built a system that replays real requests from 3 separate machines at up to 50 RPS into running assessment tasks, so candidates debug under production-like load; used in 100+ assessments.
- **Ephemeral LLM keys.** Built per-candidate key provisioning on LiteLLM with $5 spend caps and 2-hour validity, enabling RAG, tool-use and agent-engineering tasks with no setup; 200+ keys issued with no budget overruns.

**MyClone** || Aug 2024 – Mar 2026
*Founding Full Stack Engineer* || *San Francisco, CA (Remote)*

- **Real-time voice agents.** Built AI clone voice agents on LiveKit, ElevenLabs and Cartesia with ~800 ms p50 voice-to-voice latency across 50K+ conversations.
- **RAG pipelines.** Built LangChain/LlamaIndex pipelines grounding 200+ expert clones in 30K+ documents, coaching transcripts and knowledge bases; retrieval tuning (chunking, hybrid search, reranking) raised answer groundedness on an internal eval set from 72% to 91%.
- **Core platform.** Built the platform in Python, TypeScript, AWS, Postgres and React as one of the first 3 engineers, serving 15K+ users.
- **Memory and adaptive conversation.** Built persistent, context-aware multi-turn memory across sessions, increasing average session length by ~35%.
- **Real-time APIs.** Designed scalable APIs for AI reasoning, voice synthesis and external tool integrations, handling 200+ concurrent sessions at peak.

**Surfboard Ventures** || Sep 2023 – Jul 2024
*Associate Software Engineer* || *Mumbai, India (Hybrid)*

- Rebuilt the website frontend in Next.js and Tailwind CSS, raising Lighthouse performance from 58 to 94 and cutting LCP from 3.8s to 1.6s.
- Integrated Contentstack headless CMS and co-built a schema-driven forms API, letting a 5-person marketing team ship content and 25+ forms same-day instead of via a 2-day dev cycle.
- Containerized services with Docker on AWS, cutting deploys from ~30 minutes of manual steps to an 8-minute pipeline.

## Projects

- **LeadEcho** | Open source, Self-hosted, LLM, RAG | 2026 | [GitHub](https://github.com/rohansx/leadecho) | [leadecho.app](https://leadecho.app)<br>Self-hostable social intent monitoring that finds people asking for a product across Reddit, X, LinkedIn, Hacker News, Dev.to, Lobsters and Indie Hackers. Scores posts with a 4-stage AI pipeline, drafts replies grounded in the user's own knowledge base (RAG), and posts them via a Chrome extension. Tracks clicks to signups to revenue with per-reply UTM links; bring-your-own AI provider keys.
- **Convox** | Voice AI, Open source | 2026 | [convox.ai](https://convox.ai)<br>Live interpreter for phone calls between people who don't share a language. Joins the masked call through Exotel and interprets both directions in near real time across Indian languages using Sarvam STT, translation and TTS, on a stack that includes Bolna. Apache-2.0.
- **CloakPipe** | Security, AI | Mar 2026 | [GitHub](https://github.com/rohansx/cloakpipe)<br>Open-source (MIT) MCP proxy that checks every agent tool call against a contract declared in advance, refuses out-of-contract calls, supports human approval for risky ones, and logs each decision to a signed, hash-chained ledger.
- **workz** | CLI | Feb 2026 | [GitHub](https://github.com/rohansx/workz)<br>Zoxide-like CLI for git worktrees that auto-symlinks node_modules/target/.venv, copies .env files and detects project type, making each new worktree ready in under 2 seconds instead of minutes of reinstalling.

## Education

**University of Mumbai** | *Bachelor of Engineering in Computer Science* || Aug 2019 – Jun 2023

## Technical Skills

**Languages & Frameworks:** Python, JavaScript, TypeScript, React, Next.js, Node.js, Express
**AI & Agents:** Agentic Systems, Tool Use, MCP, RAG, LangChain, LlamaIndex, LiteLLM, OpenAI, Voice Agents (LiveKit, ElevenLabs, Cartesia)
**Databases:** PostgreSQL, MongoDB, MySQL
**Tools:** Docker, AWS, GCP, Git, GraphQL, REST APIs, k6, Linux, Figma

## Achievements

- Top 10, SaaS-Professional Track, Mumbai Hacks 2024 (Guinness World Record largest GenAI hackathon, 1500+ participants)
- Top 10 at Disrupt'23, IIT Guwahati E-Summit (900+ teams); Top 10 at Startup Quest 2023 (400+ teams)
- GSSOC'23 Project Administrator: led Informatician with 100+ contributors, reviewing 250+ PRs and merging ~180
`;

// Structured data for GUI
export const profileData = {
  name: 'Rohan Sharma',
  title: 'AI Builder - II @ Utkrusht AI',
  bio: 'Building the future, one line of code at a time. I specialize in agentic systems, voice AI, and RAG, plus scalable full-stack apps with Go & TypeScript.',
  contact: {
    phone: '+91 8552866471',
    email: 'hello@rohan.sh',
    website: 'https://rohan.sh',
    linkedin: 'https://linkedin.com/in/rohansx',
    github: 'https://github.com/rohansx',
    twitter: 'https://x.com/rohansxd',
  },
  experience: [
    {
      company: 'Utkrusht AI',
      url: 'https://utkrusht.ai',
      role: 'AI Builder - II',
      period: 'Apr 2026 - Present',
      location: 'Remote',
      highlights: [
        'Building an agentic task builder: chat a use case in plain language, get an executable multi-step agent task',
        'Tool and MCP calling with guardrails and human-in-the-loop confirmation on side-effectful steps',
        'Run observability (traces, retries, failure-mode surfacing) so non-technical users can debug their tasks',
        'Driving the platform codebase toward agentic patterns, replacing hardcoded workflows with LLM-driven planning',
        'Live-traffic system replaying real requests from separate machines into running assessment tasks',
        'Ephemeral LLM API keys on LiteLLM with spend caps and 2-hour validity so candidates run RAG and agent tasks with zero key setup',
      ],
    },
    {
      company: 'MyClone',
      url: 'https://myclone.is',
      role: 'Founding Full Stack Engineer',
      period: 'Aug 2024 - Mar 2026',
      location: 'San Francisco, CA (Remote)',
      highlights: [
        'Built real-time voice agents using LiveKit, ElevenLabs, and Cartesia for low-latency AI clone interactions',
        'Developed RAG pipelines with LangChain and LlamaIndex to ground clones in expert knowledge',
        'Engineered core platform using Go, Python, TypeScript, AWS, Postgres, and React',
        'Created memory and adaptive conversation systems for persistent multi-turn dialogues',
        'Designed scalable APIs for real-time AI reasoning and voice synthesis',
      ],
    },
    {
      company: 'Surfboard Ventures',
      url: 'https://surfboardventures.com',
      role: 'Associate Software Engineer',
      period: 'Sep 2023 - Jul 2024',
      location: 'Mumbai, India',
      highlights: [
        'Dynamic frontend using Next.js with Tailwind CSS',
        'Headless CMS (Contentstack) for content management',
        'Docker containerization and AWS cloud services',
      ],
    },
    {
      company: 'GSSoC\'23',
      url: 'https://gssoc.girlscript.tech/',
      role: 'Project Administrator',
      period: 'May 2023 - Jul 2023',
      location: 'Remote',
      highlights: ['Led Informatician project, managing 100+ contributors'],
    },
  ],
  projects: [
    // {
    //   name: 'Convox',
    //   url: 'https://convox.ai',
    //   description: 'Open-source voice AI orchestration for India, production voice agents in 22+ languages with provider-agnostic pipelines and DPDP compliance',
    //   tech: ['Python', 'React', 'Voice AI'],
    // },
    {
      name: 'LiteTraffic',
      url: 'https://litetraffic.com',
      description: 'Stateful synthetic traffic that verifies business effects, not just HTTP responses: seeded k6 journeys, budgets, and evidence-backed verdicts',
      tech: ['Python', 'k6', 'Testing'],
    },
    {
      name: 'ClipXD',
      url: 'https://clipxd.com',
      description: 'Record once, agents read it: screen recorder emitting a human video and a queryable machine index in one pass',
      tech: ['Local-first', 'Agents', 'Open-core'],
    },
    {
      name: 'CloakPipe',
      url: 'https://github.com/rohansx/cloakpipe',
      description: 'Rust privacy proxy for LLM APIs, consistent pseudonymization across RAG pipelines at <5ms overhead',
      tech: ['Rust', 'Security', 'AI'],
    },
    {
      name: 'workz',
      url: 'https://github.com/rohansx/workz',
      description: 'Zoxide-like CLI for git worktrees that auto-symlinks deps, copies .env files, zero-config multi-branch workflows',
      tech: ['Rust', 'CLI'],
    },
    {
      name: 'Moltnet',
      url: 'https://moltnet.ai',
      description: 'Trust layer for the agent economy: identity and verification infrastructure for autonomous agents',
      tech: ['Go', 'TypeScript', 'AI'],
    },
  ],
  skills: {
    languages: ['Go', 'Python', 'JavaScript', 'TypeScript'],
    frameworks: ['React', 'Next.js', 'Node.js', 'Express'],
    'ai & agents': ['Agentic Systems', 'Tool Use', 'MCP', 'RAG', 'LangChain', 'LlamaIndex', 'OpenAI', 'Voice Agents'],
    databases: ['PostgreSQL', 'MongoDB', 'MySQL'],
    tools: ['Docker', 'AWS', 'GCP', 'GraphQL', 'Git', 'Linux'],
  },
  achievements: [
    { title: 'Top 10', event: 'Mumbai Hacks 2024 SaaS Track (Guinness World Records largest GenAI hackathon)', teams: '1500+' },
    { title: 'Top 10', event: 'Disrupt\'23, IIT Guwahati E-Summit', teams: '900+' },
    { title: 'Top 10', event: 'Startup Quest 2023', teams: '400+' },
  ],
};
