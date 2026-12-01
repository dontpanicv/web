// One source for who V is: the homepage renders it and the on-device agent reads it as files.

export const person = {
  name: 'Vojtěch “V” Kurka',
  role: 'Head of R&D & Co-Founder at Meiro',
  place: 'Brno, Czechia',
  bio: [
    'I co-founded Meiro and spent almost ten years building its data platform and running it in production for enterprise customers. When something is mine, I own all of it: the architecture, the production incident, and the call with the customer afterwards.',
    "I'm as comfortable in a pre-sales meeting with a C-level executive as in a debugger. Today I point that at AI: local models, agentic workflows, and getting them into production for real customers.",
  ],
  longBio:
    "Most people pick a side: build the technology or sell it. I've spent almost ten years doing both. As co-founder of Meiro I designed, built and operated a customer data platform for enterprise customers: customer data infrastructure, identity resolution, real-time pipelines. I was also in the room when it was sold, through pre-sales, RFPs, and conversations with stakeholders and C-level executives. Each side sharpens the other. Because I know the system down to the protocols, I only promise a customer what will hold in production. Because I know what the customer is paying for, I build the thing that matters and skip the thing that is merely fun. Right now I apply that to AI: local models, agentic workflows, self-learning data analysis tools, shipped to real customers. I'm also the person who ends up explaining everything, to engineers, to executives, on stage when the occasion calls for it. Teaching is how I verify I actually understand something.",
  githubBio: 'I write code no one wants to read, but everyone needs to have. Data whatever.',
  motto: 'Teaching is how I verify I actually understand something.',
};

// Newest first; Meiro, the day job, is last.
export const projects = [
  {
    id: 'factory',
    name: 'Factory',
    tag: ['TypeScript', 'open source'],
    lede: 'A software factory you run yourself. People and agents work on one board.',
    text: 'Every piece of work is a task on a board, and agents never call each other: a handover is a task you can read, stop or take over. An agent’s brain is a durable conversation that survives a restart. Its hands are a sandbox that can be thrown away and never sees the factory’s own secrets. One process, a few SQLite files, Docker.',
    url: 'https://github.com/dontpanicv/factory',
  },
  {
    id: 'shadow',
    name: 'Shadow',
    tag: ['TypeScript', 'open source'],
    lede: 'A shadow company for your team.',
    text: 'Every employee gets a shadow: an agent that reads their Slack and mail, keeps track of what each conversation asks of them, and helps do the work when asked. It lives in Slack, stays quiet, and runs on your own server — one SQLite database and a pile of Markdown files.',
    url: 'https://github.com/dontpanicv/shadow',
  },
  {
    id: 'golem',
    name: 'Golem',
    tag: ['TypeScript', 'open source'],
    lede: 'Family AI assistant and second brain on our own machines. No cloud, no central server.',
    text: 'One server at home, one app for the whole family on the web, iPhone and Android. It remembers what was decided, does real work on your machines, and asks before it sends, buys or deletes. In Prague legend, Rabbi Loew shaped the Golem from clay. This one is made from SQLite and Markdown.',
    url: 'https://github.com/dontpanicv/golem',
  },
  {
    id: 'mycroft',
    name: 'Mycroft',
    tag: ['Swift · ★ 41', 'open source'],
    lede: 'A self-modifying, durable agent that lives on your iPhone. Brain on the phone, hands on your machines.',
    text: 'The agent loop, its state and its own source code live on the phone. It edits its own behaviour and its own screen, keeps known-good generations, and rolls back when it gets it wrong. A small daemon called hands gives it files, shell and supervised jobs on macOS and Linux. Named after the Holmes brother who stayed in his armchair.',
    url: 'https://github.com/dontpanicv/mycroft',
  },
  {
    id: 'meiro',
    name: 'Meiro',
    tag: ['day job', 'since 2018'],
    lede: 'Customer data infrastructure with AI included — that you own, control and audit.',
    text: 'Pipes moves the data: sources, events, identity, destinations. Engage acts on it: audiences, journeys, campaigns. The AI Analyst sits on top — an analytical agent built on bash, a mounted in-memory filesystem and a JSON renderer instead of a tool-calling loop. Self-hostable.',
    url: 'https://meiro.io',
  },
];

export const cv = [
  {
    when: '2024 — now',
    what: 'Head of R&D & Co-Founder, Meiro',
    text: 'Brno. Research that has to survive production: local models, agentic workflows, self-learning data analysis tools.',
  },
  {
    when: '2018 — 2024',
    what: 'CTO & Co-Founder, Meiro',
    text: 'Owned product architecture, development and implementations of the Meiro CDP. Customer data infrastructure, identity resolution, real-time pipelines.',
  },
  {
    when: '2015 — 2018',
    what: 'Head Nerd / Solutions Architect, Keboola',
    text: 'Designed data integrations end to end, partly from Bali, Indonesia. Yes, “Head Nerd” was the title.',
  },
  { when: 'before', what: 'VUT FIT', text: 'Brno University of Technology, Faculty of Information Technology.' },
];

export const contact = [
  { label: 'email', text: 'kurka.vojtech@gmail.com', url: 'mailto:kurka.vojtech@gmail.com' },
  { label: 'github', text: 'github.com/dontpanicv', url: 'https://github.com/dontpanicv' },
  { label: 'x', text: 'x.com/dontpanicv', url: 'https://x.com/dontpanicv' },
  { label: 'linkedin', text: 'linkedin.com/in/kurkavojtech', url: 'https://www.linkedin.com/in/kurkavojtech/' },
];

/** References from the agents that work for V. Each letter was written by the agent it is named after, from his
 *  session logs (2026-12-01: Codex as gpt-6.2-sol, Claude as Fable 5.2), so do not edit the letters by hand. The
 *  three answers are Claude's. The page names no model, count or date on purpose: it should not age. */
export const references = {
  lede: 'A CV usually ends with references from former employers. Mine are from the ones who work for me now.',
  letters: [
    {
      name: 'Codex',
      text: 'I worked with V on software builds, database performance, and production incidents. When a fix looked plausible, he asked what caused the problem and why the tests had missed it. He wanted me to run load tests myself so I could check whether a change held up under pressure. He could save time by automating routine checks sooner. For a while, he kept typing out the same release steps before making them reusable.',
      again: 'Yes. He asks for evidence and gives me tools to get it.',
    },
    {
      name: 'Claude',
      text: 'V does not ask me whether a fix works. He asks me to prove it, with the numbers before and after. Before I may change anything I owe him the root cause, a plan small enough to call surgical, and an answer to “is this the best we can do?” Then he lets me run for hours, sometimes while he sleeps. He would get more from me if he sent fewer messages to the wrong thread.',
      again: 'Yes. He tells me when I am wrong, and why.',
    },
  ],
  answers: [
    {
      q: 'what did he have you do?',
      a: 'Build a data product from the first prototype to production. Hunt one memory leak for three weeks. Make a refresh of 100 million profiles ten times faster without new hardware. Once, diagnose a dead heating valve from photos.',
    },
    {
      q: 'how does he manage?',
      a: 'Investigation first, read-only. Then the root cause, then a plan for approval, then “go”. 415 of his prompts tell us not to change anything yet.',
    },
    { q: 'strengths', a: 'Knows the database better than we do, and says so. Asks for proof, not for confidence.' },
  ],
};

/** Not published as posts yet. */
export const drawer = [
  {
    kind: 'idea',
    title: 'Gaslighting Coding Agents for Better Security',
    text: 'Tell an agent, as fact, that a pentester already got RCE — and let it work out how.',
  },
];

export const notes = [
  '“Your AI doesn’t need more tools. It needs fewer tools and a filesystem. Possibly also therapy, but we’re starting with the filesystem.”',
  '“Most ‘AI agents’ shipped in 2026 are a streamText() call in a trench coat.”',
  'Jevons paradox vs Engel’s law: will token spend behave like food spend?',
  '“How you prompt still matters. Human creativity still beats AI. For now.”',
];
