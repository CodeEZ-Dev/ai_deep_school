import type { LearningPathItem } from '../types/curriculum';

export const LEARNING_PATHS: LearningPathItem[] = [
  {
    id: 'absolute-beginner',
    title: 'Absolute Beginner to Data Analyst',
    audience: 'School & college students, zero coding background',
    duration: '8–10 Weeks',
    description:
      'Start from installing Python and VS Code, build confidence in loops, functions, data structures, NumPy, Pandas, SQLite, statistics, probability, and EDA.',
    modules: ['start-here', 'python', 'statistics'],
    outcomes: [
      'Understand AI, ML, LLMs, terminal basics & errors with zero jargon',
      'Write clean Python programs and solve 20+ coding challenges',
      'Analyze real CSV datasets with NumPy, Pandas, and SQLite3',
      'Grasp vectors, dot products, derivatives, stats, probability & EDA',
    ],
    recommendedStart: '/start-here/what-is-ai-ml-llm/',
  },
  {
    id: 'ml-engineer',
    title: 'Complete Machine Learning Engineer',
    audience: 'Graduates & software developers pivoting to ML',
    duration: '14–18 Weeks',
    description:
      'Master Python engineering, statistics, feature engineering, every classical ML algorithm from scratch, plus Docker, Git, MLflow, and cloud deployment.',
    modules: ['python', 'statistics', 'machine-learning', 'mlops'],
    outcomes: [
      'Implement Linear/Logistic Regression, SVM, Trees, RF, XGBoost, PCA, K-Means & DBSCAN',
      'Design leak-free scikit-learn Pipelines with proper cross-validation',
      'Containerize ML REST APIs with Docker and Flask/BentoML',
      'Track experiments in MLflow/DagsHub and deploy via GitHub Actions',
    ],
    recommendedStart: '/machine-learning/what-is-ml/',
  },
  {
    id: 'deep-learning-nlp',
    title: 'Deep Learning, NLP & Generative AI Engineer',
    audience: 'ML practitioners advancing to neural networks, Transformers & LLMs',
    duration: '12–16 Weeks',
    description:
      'Go from classical NLP and Word2Vec through ANNs, CNNs, RNNs, LSTMs, GRUs, Attention, full Transformers, Hugging Face, OpenAI APIs, and LoRA/QLoRA fine-tuning.',
    modules: ['nlp', 'deep-learning', 'genai', 'llm-finetune'],
    outcomes: [
      'Build TF-IDF, Word2Vec, RNN, and LSTM sentiment & next-word apps',
      'Derive backpropagation, LSTM gates, and scaled dot-product attention',
      'Use Hugging Face, OpenAI APIs, Prompt Engineering, and open-source LLMs',
      'Fine-tune foundation models efficiently with PEFT, LoRA, and QLoRA',
    ],
    recommendedStart: '/nlp/nlp-fundamentals/',
  },
  {
    id: 'rag-llm-architect',
    title: 'RAG, Vector DBs & LLMOps Architect',
    audience: 'Engineers building production enterprise LLM & search apps',
    duration: '8–10 Weeks',
    description:
      'Design grounded Retrieval-Augmented Generation systems with vector search, hybrid retrieval, tool-calling APIs, security guardrails, Vertex AI, Bedrock, and CI/CD.',
    modules: ['rag', 'genai', 'mlops'],
    outcomes: [
      'Architect end-to-end RAG pipelines with chunking, embeddings & reranking',
      'Deploy persistent indexes across ChromaDB, Pinecone, FAISS & Weaviate',
      'Harden LLM apps with guardrails, API validation, caching & observability',
      'Ship production GenAI workloads with Docker, AWS Bedrock, Vertex AI & CI/CD',
    ],
    recommendedStart: '/rag/rise-of-modern-ai-systems/',
  },
  {
    id: 'agentic-mcp-specialist',
    title: 'Agentic AI, LangGraph & MCP Specialist',
    audience: 'Builders creating autonomous multi-agent workflows & tool servers',
    duration: '10–12 Weeks',
    description:
      'Master LangChain V1, Pydantic structured outputs, stateful LangGraph workflows, HITL, Agentic/CRAG/Adaptive & Vectorless RAG, Deep Agents, Context Engineering, and MCP.',
    modules: ['rag', 'agentic-ai', 'mcp'],
    outcomes: [
      'Build cyclic LangGraph agents with checkpointers, streaming & HITL interrupts',
      'Implement Agentic RAG, Corrective RAG (CRAG), Adaptive RAG & Vectorless RAG',
      'Apply Write/Select/Compress/Isolate context engineering for Deep Agents',
      'Author typed Python FastMCP servers and connect them to Claude Desktop, Cursor & LangGraph',
    ],
    recommendedStart: '/agentic-ai/agentic-course-welcome/',
  },
  {
    id: 'interview-sprint',
    title: 'AI / ML / GenAI Interview Mastery Sprint',
    audience: 'Candidates preparing for technical & system-design interviews',
    duration: '4–6 Weeks',
    description:
      'High-impact revision spanning all 10 tracks: Python coding, statistics derivations, ML trade-offs, Transformers, RAG debugging, GenAI/LLMOps, LangGraph, MCP, and mock role-play.',
    modules: [
      'python',
      'statistics',
      'machine-learning',
      'mlops',
      'nlp',
      'deep-learning',
      'rag',
      'genai',
      'agentic-ai',
      'mcp',
      'llm-finetune',
    ],
    outcomes: [
      'Ace Python data-structure problems, memory management, and concurrency questions',
      'Explain Bessel’s correction, p-values, bias-variance, boosting & regularization cleanly',
      'Walk through Transformers, LoRA/QLoRA, RAG failure debugging & tool-calling security',
      'Defend LangGraph HITL, Context Engineering, MCP JSON-RPC & MLOps architectures',
    ],
    recommendedStart: '/interviews/',
  },
];
