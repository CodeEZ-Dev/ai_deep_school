export type NewsCategory =
  | 'All'
  | 'LLMs & Open Weights'
  | 'Agents & MCP'
  | 'RAG & Search'
  | 'Python & Data'
  | 'MLOps & Infra'
  | 'Research & Learning';

export interface CuratedBrief {
  id: string;
  title: string;
  source: string;
  sourceUrl: string;
  category: Exclude<NewsCategory, 'All'>;
  level: 'Beginner Friendly' | 'Intermediate' | 'Advanced';
  summary: string;
  whyItMatters: string;
  lessonLabel: string;
  lessonPath: string;
}

export interface LiveNewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
  category: Exclude<NewsCategory, 'All'>;
  summary: string;
  lessonPath: string;
  lessonLabel: string;
}

export interface LiveNewsFeed {
  lastUpdated: string;
  sources: string[];
  items: LiveNewsItem[];
}

export const NEWS_CATEGORIES: NewsCategory[] = [
  'All',
  'LLMs & Open Weights',
  'Agents & MCP',
  'RAG & Search',
  'Python & Data',
  'MLOps & Infra',
  'Research & Learning',
];

export const OFFICIAL_SOURCES: {
  name: string;
  url: string;
  focus: string;
  category: Exclude<NewsCategory, 'All'>;
}[] = [
  { name: 'Hugging Face Blog', url: 'https://huggingface.co/blog', focus: 'Open-weight models, Transformers, PEFT & datasets', category: 'LLMs & Open Weights' },
  { name: 'PyTorch Blog', url: 'https://pytorch.org/blog/', focus: 'Deep learning runtime, compilation & training speedups', category: 'MLOps & Infra' },
  { name: 'Python Insider', url: 'https://blog.python.org/', focus: 'Official Python releases, typing & performance news', category: 'Python & Data' },
  { name: 'Google Research Blog', url: 'https://research.google/blog/', focus: 'Peer-reviewed AI, ML & science breakthroughs', category: 'Research & Learning' },
  { name: 'OpenAI News', url: 'https://openai.com/news/', focus: 'Official model releases, APIs & safety updates', category: 'LLMs & Open Weights' },
  { name: 'GitHub AI & ML Blog', url: 'https://github.blog/ai-and-ml/', focus: 'Copilot, coding agents, MCP & developer workflows', category: 'Agents & MCP' },
  { name: 'NVIDIA GenAI Blog', url: 'https://developer.nvidia.com/blog/category/generative-ai/', focus: 'GPU inference, TensorRT, vLLM & quantization', category: 'MLOps & Infra' },
  { name: 'LangChain Blog', url: 'https://blog.langchain.com/', focus: 'LangGraph, Agentic RAG, evals & observability', category: 'Agents & MCP' },
  { name: 'LLM Architecture Gallery', url: 'https://sebastianraschka.com/llm-architecture-gallery/', focus: 'Visual side-by-side diagrams of GPT, Llama, Qwen, DeepSeek & Gemma', category: 'LLMs & Open Weights' },
  { name: 'Ahead of AI (Raschka)', url: 'https://magazine.sebastianraschka.com/', focus: 'Deep visual LLM & reasoning research guides by Sebastian Raschka', category: 'Research & Learning' },
  { name: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/', focus: 'Open MCP specification, SDKs & security updates', category: 'Agents & MCP' },
  { name: 'Anthropic Engineering', url: 'https://www.anthropic.com/engineering', focus: 'Context engineering, agents & reliable LLM systems', category: 'Agents & MCP' },
  { name: 'Simon Willison’s Weblog', url: 'https://simonwillison.net/', focus: 'Practical hands-on notes on LLMs, local models & Python', category: 'LLMs & Open Weights' },
];

export const CURATED_BRIEFS: CuratedBrief[] = [
  {
    id: 'brief-llm-arch-gallery',
    title: 'Interactive LLM Architecture Gallery: Compare 100+ Open Models Visually',
    source: 'Sebastian Raschka',
    sourceUrl: 'https://sebastianraschka.com/llm-architecture-gallery/',
    category: 'LLMs & Open Weights',
    level: 'Beginner Friendly',
    summary: 'Sebastian Raschka’s visual gallery puts GPT-2, Llama 3/4, DeepSeek V3/R1, Qwen3, OLMo 2, and Gemma 3 side by side so you can actually SEE how GQA, MLA, MoE, and normalization evolve across modern LLMs.',
    whyItMatters: 'Seeing real architectures drawn identically makes dense research papers click in 2 minutes instead of 2 hours — the best free visual companion to Deep Learning Transformers.',
    lessonLabel: 'Learn Attention & QKV',
    lessonPath: '/deep-learning/scaled-dot-product-attention/',
  },
  {
    id: 'brief-mcp-standard',
    title: 'MCP Is Becoming the Universal Plug for AI Tools',
    source: 'Model Context Protocol',
    sourceUrl: 'https://modelcontextprotocol.io/',
    category: 'Agents & MCP',
    level: 'Beginner Friendly',
    summary: 'Instead of building custom integrations for every AI app and every database, teams write one MCP server and connect it to IDEs, desktop assistants, and agent frameworks.',
    whyItMatters: 'Learning MCP once transfers across Claude Desktop, Cursor, LangGraph, and enterprise internal copilots — making it a high-leverage skill for modern AI engineers.',
    lessonLabel: 'Learn MCP Basics',
    lessonPath: '/mcp/mcp-introduction/',
  },
  {
    id: 'brief-context-engineering',
    title: 'From Prompt Engineering to Context Engineering',
    source: 'Anthropic Engineering',
    sourceUrl: 'https://www.anthropic.com/engineering',
    category: 'Agents & MCP',
    level: 'Intermediate',
    summary: 'Production teams increasingly focus less on phrasing a single magic prompt and more on curating the exact memories, tool outputs, skills, and summaries inside the context window.',
    whyItMatters: 'Bigger context windows still suffer from noise and cost. Mastering Write, Select, Compress, and Isolate makes your agents noticeably smarter and cheaper.',
    lessonLabel: 'Read Context Engineering',
    lessonPath: '/agentic-ai/context-engineering-types/',
  },
  {
    id: 'brief-small-open-models',
    title: 'Compact Fine-Tuned Models Rival Giant APIs on Focused Tasks',
    source: 'Hugging Face Blog',
    sourceUrl: 'https://huggingface.co/blog',
    category: 'LLMs & Open Weights',
    level: 'Intermediate',
    summary: 'With LoRA, QLoRA (4-bit NF4), and Knowledge Distillation, teams routinely fine-tune compact encoder and decoder models that run far faster and cheaper than frontier APIs.',
    whyItMatters: 'You don’t need a massive GPU cluster to customize AI. Knowing when to pick DistilBERT, LoRA, or RAG saves thousands in inference bills.',
    lessonLabel: 'Explore LoRA & QLoRA',
    lessonPath: '/genai/peft-lora-qlora/',
  },
  {
    id: 'brief-hybrid-agentic-rag',
    title: 'Production RAG Moves Beyond Naive Chunk-and-Search',
    source: 'LangChain Blog',
    sourceUrl: 'https://blog.langchain.com/',
    category: 'RAG & Search',
    level: 'Intermediate',
    summary: 'Real-world apps pair hybrid keyword + vector search, metadata ACL filters, relevance grading (Corrective RAG), and structured evaluation loops instead of blind top-k retrieval.',
    whyItMatters: 'Most "hallucination" bugs are actually retrieval bugs. Inspecting retrieved chunks first is the fastest way to debug any RAG app.',
    lessonLabel: 'Master RAG Architecture',
    lessonPath: '/rag/rag-architecture/',
  },
  {
    id: 'brief-python-typing-uv',
    title: 'Modern Python AI Workflows Embrace Fast Packaging & Strict Types',
    source: 'Python Insider',
    sourceUrl: 'https://blog.python.org/',
    category: 'Python & Data',
    level: 'Beginner Friendly',
    summary: 'Tools like `uv` and Pydantic v2 make Python environments faster to install and dramatically safer when validating structured LLM outputs and API payloads.',
    whyItMatters: 'Clean fundamentals — virtual environments, type hints, and error reading — save more hours than memorizing any trending AI library.',
    lessonLabel: 'Start Python Foundations',
    lessonPath: '/python/virtual-environments/',
  },
  {
    id: 'brief-mlops-evals',
    title: 'Evaluation & Guardrails Now Matter as Much as Model Quality',
    source: 'Google Research Blog',
    sourceUrl: 'https://research.google/blog/',
    category: 'MLOps & Infra',
    level: 'Beginner Friendly',
    summary: 'Shipping reliable AI means tracking datasets, logging traces, defending against prompt injection, and testing regressions continuously before every release.',
    whyItMatters: 'Interviewers care deeply about *how you know your model works in production*, not just whether a demo worked once on your laptop.',
    lessonLabel: 'Review MLOps & Evals',
    lessonPath: '/mlops/containers-vs-vms/',
  },
];
