// Content for the home page. Copy is written lowercase on purpose.

export interface Link {
  label: string;
  href: string;
}

export interface NoteContent {
  title: string;
  body: string;
  link?: Link;
}

// The leadecho launch video, served from public/
export const LAUNCH_VIDEO_FILE = '/leadecho-launch.mp4';
export const LAUNCH_VIDEO_POSTER = '/leadecho-launch.jpg';
export const LAUNCH_POST_URL = 'https://lnkd.in/p/dVvuDsdt';

// Star counts as of 2026-12-23; replaced by live numbers when GitHub answers.
export const STAR_FALLBACK: Record<string, number> = {
  workz: 96,
  cloakpipe: 53,
  ctxgraph: 42,
  wardn: 39,
  leadecho: 13,
};

// Cards behind the underlined phrases in the intro. Home fills in the live github counts.
export const notes: Record<string, NoteContent> = {
  utkrusht: {
    title: 'hiring by doing the work.',
    body: 'i build the assessments: candidates get a real environment and solve rag and agent tasks in it, with nothing to set up.',
    link: { label: 'utkrusht.ai', href: 'https://utkrusht.ai' },
  },
  cloakpipe: {
    title: 'a gate for ai agents.',
    body: 'it checks every tool call against rules you write, holds the risky ones for a human, and signs every decision. open source, and you host it yourself. won foss hack 2026, and selected for claude for startups by anthropic.',
    link: { label: 'cloakpipe.co', href: 'https://cloakpipe.co' },
  },
  myclone: {
    title: 'one of the first three engineers.',
    body: 'i joined in august 2024 and stayed until march 2026, helping build voice agents that handled 50,000+ conversations.',
    link: { label: 'myclone.is', href: 'https://myclone.is' },
  },
  pause: {
    title: 'one pause, three jobs.',
    body: 'speech recognition, the model’s reply and speech synthesis all have to fit in it. the median was about 800 ms.',
  },
  leadecho: {
    title: 'find the people already asking.',
    body: 'you give it your website, and it watches reddit, x, linkedin and hacker news for people describing the problem you solve.',
    link: { label: 'leadecho.app', href: 'https://leadecho.app' },
  },
  buyers: {
    title: 'it’s reddit.',
    body: 'of the roughly 700 real leads leadecho found in its first month, 603 came from there.',
  },
  github: {
    title: 'most are experiments; a few stuck.',
    body: '',
    link: { label: 'github.com/rohansx', href: 'https://github.com/rohansx' },
  },
  physics: {
    title: 'currently: neutrinos.',
    body: 'trillions of them pass through you every second and almost never touch anything, so detectors are built deep underground and filled with thousands of tonnes of water.',
  },
};

export const GITHUB_REPOS_FALLBACK = 172;

export interface Project {
  id: string;
  name: string;
  kind: string;
  repo?: string; // key into the star counts
  pitch: string;
  body: string;
  links: Link[];
  outcome?: string;
  hasLaunchVideo?: boolean;
}

export const projects: Project[] = [
  {
    id: 'leadecho',
    name: 'leadecho',
    kind: 'go / self-hostable',
    repo: 'leadecho',
    pitch: 'find the people already asking for what you built.',
    body: 'you give it your website. it watches reddit, x, linkedin and hacker news for people describing the problem you solve, and scores every post. it started when building the product turned out to be the easy part and finding the people who wanted it wasn’t.',
    links: [
      { label: 'leadecho.app', href: 'https://leadecho.app' },
      { label: 'github', href: 'https://github.com/rohansx/leadecho' },
    ],
    outcome:
      'built and launched solo in december 2026. on my own account it found its first leads in six minutes. in its first month it read 22,000 posts and found about 700 qualified leads. reddit turned out to be where buyers ask: 603 leads from 6,800 posts.',
    hasLaunchVideo: true,
  },
  {
    id: 'lastdroplab',
    name: 'last drop lab',
    kind: 'python / open source',
    pitch: 'small problems, big experiments.',
    body: 'pick an everyday annoyance, like chai that spills when you walk or a pizza slice that flops. play with a model of it, try a fix at home, measure the difference, and see if someone else can repeat it. i’m building it now, and the first challenges are ready to play.',
    links: [
      { label: 'lastdroplab.com', href: 'https://lastdroplab.com' },
      { label: 'github', href: 'https://github.com/rohansx/lastdroplab' },
    ],
  },
  {
    id: 'convox',
    name: 'convox',
    kind: 'python / voice',
    pitch: 'a live interpreter inside a phone call.',
    body: 'two people who don’t share a language talk on the same call. each one speaks and hears their own language, in near real time, across indian languages.',
    links: [
      { label: 'convox.ai', href: 'https://convox.ai' },
      { label: 'github', href: 'https://github.com/rohansx/convox-twilio' },
    ],
    outcome:
      'top 50 of 2,000+ submissions at bolna symphony 2026, which came with an invitation to the voice ai summit.',
  },
  {
    id: 'cloakpipe',
    name: 'cloakpipe',
    kind: 'rust / open source',
    repo: 'cloakpipe',
    pitch: 'a gate between ai agents and the tools they call.',
    body: 'an open-source control plane for ai agents. you host it yourself; it checks every tool call against rules you write, holds risky calls for a human to approve, and signs every decision.',
    links: [
      { label: 'cloakpipe.co', href: 'https://cloakpipe.co' },
      { label: 'github', href: 'https://github.com/rohansx/cloakpipe' },
    ],
    outcome:
      'it began as a proxy that masked sensitive data before it reached a model, and that version won foss hack 2026. then it grew into the gate. also selected for claude for startups by anthropic, and for e-summit at iit bombay.',
  },
  {
    id: 'workz',
    name: 'workz',
    kind: 'rust / cli',
    repo: 'workz',
    pitch: 'a git worktree that’s ready to work in, in under 2 seconds.',
    body: 'it links node_modules, target and .venv, copies .env files and keeps ports and databases apart, so several coding agents can work on one repo at the same time. it started with a worktree that needed minutes of reinstalling every single time.',
    links: [
      { label: 'github', href: 'https://github.com/rohansx/workz' },
      { label: 'why i built it', href: '/blogs/6/git-worktree-nightmare-made-me-build-workz' },
    ],
  },
  {
    id: 'wardn',
    name: 'wardn',
    kind: 'rust / security',
    repo: 'wardn',
    pitch: 'let agents use api keys without ever seeing them.',
    body: 'the agent gets a placeholder token and the real key is added at the network layer. a leaked prompt or a bad plugin has nothing to steal.',
    links: [
      { label: 'github', href: 'https://github.com/rohansx/wardn' },
      { label: 'how it works', href: '/blogs/13/ai-agent-api-keys-exposed-structural-fix-wardn' },
    ],
  },
  {
    id: 'ctxgraph',
    name: 'ctxgraph',
    kind: 'rust / local-first',
    repo: 'ctxgraph',
    pitch: 'memory for ai agents and the people working with them.',
    body: 'a context graph that lives in one sqlite file on your machine, with no graph database to run.',
    links: [
      { label: 'ctxgraph.io', href: 'https://ctxgraph.io' },
      { label: 'github', href: 'https://github.com/rohansx/ctxgraph' },
      { label: 'sqlite as a graph database', href: '/blogs/12/sqlite-as-graph-database-recursive-ctes-semantic-search' },
    ],
  },
];

export const alsoBuilt: Link[] = [
  { label: 'nullbox', href: 'https://github.com/rohansx/nullbox' },
  { label: 'agidb', href: 'https://github.com/rohansx/agidb' },
  { label: 'reflect', href: 'https://github.com/rohansx/reflect' },
  { label: 'tabkeep', href: 'https://github.com/rohansx/tabkeep' },
  { label: 'lobby', href: 'https://github.com/rohansx/lobby' },
  { label: 'nvidia-litellm-router', href: 'https://github.com/rohansx/nvidia-litellm-router' },
];

export interface Question {
  ask: string;
  body: string;
  link?: Link;
}

// The one i'm working on now, shown as a card above the others
export const currentQuestion: Question = {
  ask: 'can everyday annoyances turn into real science?',
  body: 'why does your chai spill when you walk? someone could test that tonight with one cup, and someone else could check the answer tomorrow. i want to see what happens when thousands of people do.',
  link: { label: 'play an experiment', href: 'https://lastdroplab.com' },
};

export const questions: Question[] = [
  {
    ask: 'what would we build if energy were almost free?',
    body: 'fresh water from the sea, food grown anywhere, carbon pulled back out of the air. so many impossible problems are really energy problems. i want to understand what still stands in the way, from fusion to storage, and whether ai agents could help run the experiments that get us there.',
  },
  {
    ask: 'could an ai discover a new law of physics?',
    body: 'an experiment i’d like to run: give an agent a world with unfamiliar gravity, and count how many experiments it takes to predict where a ball will land.',
  },
  {
    ask: 'could agents invent their own language?',
    body: 'give a group of agents a shared task and a handful of meaningless symbols. i want to see whether they agree on words without being taught any.',
  },
  {
    ask: 'what does evolution build when there are no wheels?',
    body: 'i started on this one. a small world in your browser evolves machines out of rods and powered hinges, to carry a parcel as far as they can. then it checks whether evolution really beat random guessing.',
    link: { label: 'universe zero', href: 'https://github.com/rohansx/universe-zero' },
  },
];

export interface Win {
  event: string;
  result: string;
  year: string;
  href?: string; // public results page, where there is one
}

export const wins: Win[] = [
  {
    event: 'foss hack',
    result: 'winner among 800 projects, with cloakpipe',
    year: '2026',
    href: 'https://fossunited.org/fosshack/results?year=2026',
  },
  { event: 'claude for startups, anthropic', result: 'selected, with cloakpipe', year: '2026' },
  { event: 'bolna symphony', result: 'top 50 of 2,000+, with convox', year: '2026' },
  { event: 'e-summit, iit bombay', result: 'selected, with cloakpipe', year: '2026' },
  { event: 'mumbai hacks', result: 'top 10, saas professional track', year: '2024' },
  { event: 'disrupt, iit guwahati', result: 'top 10 of 900+ teams', year: '2023' },
];

export interface Quote {
  text: string; // verbatim
  who: string;
  profile?: string;
  context: string;
  highlight?: string; // part of the context to make stand out
  link?: Link;
  screenshot?: { label: string; src: string; caption: string }; // the original, shown in a popup
}

const LINKEDIN_RECS: Link = {
  label: 'see it on linkedin',
  href: 'https://www.linkedin.com/in/rohansx/details/recommendations/',
};

export const quotes: Quote[] = [
  {
    text: 'He shipped at crazy speed, turning half-baked ideas into working prototypes almost overnight…',
    who: 'vignesh ravichandran',
    profile: 'https://www.linkedin.com/in/vigneshravichandran28/',
    context: 'engineering manager at snowflake',
    highlight: 'snowflake',
    link: LINKEDIN_RECS,
    screenshot: {
      label: 'view',
      src: '/endorsement/vignesh.webp',
      caption: 'recommendation, march 2026',
    },
  },
  {
    text: 'Rohan brings a proactive, problem-solving mindset to his work, and he would be a highly reliable asset to any engineering team.',
    who: 'rishikesh',
    profile: 'https://www.linkedin.com/in/rishikeshkumar/',
    context: 'co-founder and cto at dubpro.ai, rag collaborator',
    link: LINKEDIN_RECS,
    screenshot: {
      label: 'view',
      src: '/endorsement/rishikesh.webp',
      caption: 'recommendation, march 2026',
    },
  },
  {
    text: 'Rohan stayed updated with emerging technologies and actively participated in hackathons, bringing innovative ideas and executing them with solid technical depth.',
    who: 'kshitija katare',
    profile: 'https://www.linkedin.com/in/kshitijakatare/',
    context: 'my manager at surfboard ventures',
    link: LINKEDIN_RECS,
    screenshot: {
      label: 'view',
      src: '/endorsement/kshitija.webp',
      caption: 'recommendation, february 2026',
    },
  },
  {
    text: 'Amazing. It’s like magic. As I said, I am impressed with how you figured all of this out.',
    who: 'viggy28',
    profile: 'https://github.com/viggy28',
    context: 'vignesh, engineering manager at snowflake',
    highlight: 'snowflake',
    screenshot: {
      label: 'view review',
      src: '/endorsement/1.webp',
      caption: 'reviewing my custom-domain pull request at myclone',
    },
  },
  {
    text: 'Massive. Kudos @rohansx in helping us achieve the agentic GTM future',
    who: 'viggy28',
    profile: 'https://github.com/viggy28',
    context: 'vignesh, engineering manager at snowflake',
    highlight: 'snowflake',
    screenshot: {
      label: 'view review',
      src: '/endorsement/2.webp',
      caption: 'approving my pull request at myclone',
    },
  },
];
