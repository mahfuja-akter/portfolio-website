export type PortfolioProject = {
  category: string
  impact: string
  title: string
  summary: string
  results: string[]
  tags: string[]
}

export const heroStats = [
  { label: 'Systems shipped', value: '12+' },
  { label: 'Model focus', value: 'LLM / ML' },
  { label: 'Design style', value: 'Light + refined' },
]

export const principles = [
  {
    index: 1,
    title: 'Product-first AI',
    description:
      'I build around the user journey first, then shape the model stack around the real problem the product has to solve.',
  },
  {
    index: 2,
    title: 'Reliable evaluation',
    description:
      'Every AI feature should have a way to measure quality, not just a nice demo. I favor repeatable checks and clear metrics.',
  },
  {
    index: 3,
    title: 'Beautiful execution',
    description:
      'Strong interfaces, motion discipline, and polished detail help technical work feel credible at first glance.',
  },
]

export const projects: PortfolioProject[] = [
  {
    category: 'LLM Product',
    impact: 'Search-to-answer workflows',
    title: 'Atlas Knowledge Copilot',
    summary:
      'A retrieval-driven assistant that turns fragmented internal docs into structured, source-aware answers for teams that need speed and trust.',
    results: [
      'Reduced time spent searching for technical context',
      'Added citations, answer confidence, and fallback logic',
      'Designed for readable, executive-friendly output',
    ],
    tags: ['RAG', 'Vector search', 'Prompt design', 'Evaluation'],
  },
  {
    category: 'ML Platform',
    impact: 'Prediction pipelines',
    title: 'Signal Forecast Studio',
    summary:
      'A lightweight forecasting system with clean dashboards, experiment tracking, and a calm interface for checking model behavior over time.',
    results: [
      'Unified experiments into a single workflow',
      'Used visual feedback to make model drift easier to spot',
      'Kept the reporting layer simple for non-technical viewers',
    ],
    tags: ['Time series', 'MLOps', 'Dashboards', 'Monitoring'],
  },
  {
    category: 'Agent Workflow',
    impact: 'Automated operations',
    title: 'Flow Orchestrator',
    summary:
      'An AI-assisted task runner that coordinates repeated knowledge work, with clear state, human override points, and a polished command center.',
    results: [
      'Built for composable tasks and human-in-the-loop control',
      'Tracked actions and results for safer execution',
      'Balanced automation with transparent UX feedback',
    ],
    tags: ['Agents', 'Automation', 'UX systems', 'State management'],
  },
]

export const skills = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'Scikit-learn',
  'LLMs',
  'RAG',
  'Prompt engineering',
  'Vector databases',
  'Data pipelines',
  'Experiment tracking',
  'React',
  'TypeScript',
  'GSAP',
  'UI systems',
]

export const timeline = [
  {
    year: '2026',
    title: 'AI Engineer focused on practical product delivery',
    description:
      'Building reliable AI features, interactive interfaces, and systems that are easy for teams to understand and maintain.',
  },
  {
    year: '2025',
    title: 'ML engineer translating experiments into shipped tools',
    description:
      'Worked across modeling, evaluation, and deployment details so machine learning could move from notebook to product.',
  },
  {
    year: 'Earlier',
    title: 'Design-minded engineering foundation',
    description:
      'Developed an approach that values architecture, visual clarity, and careful execution in the same workflow.',
  },
]