export interface TopicDefinitionEntry {
  definition: string;
  simpleWords: string;
  whyItMatters: string[];
  analogy?: string;
  applications?: string[];
}

/**
 * Curated, accurate, textbook-quality definitions keyed by "<moduleSlug>/<subtopicSlug>".
 * Every entry replaces generic phrasing with a crisp, authoritative explanation inspired by
 * clean developer documentation (zero section-number boilerplate).
 */
export const TOPIC_DEFINITIONS: Record<string, TopicDefinitionEntry> = {
  // === PYTHON CORE ===
  'python/data-types': {
    definition: 'A data type classifies what kind of value a variable holds — such as whole numbers (`int`), decimals (`float`), text (`str`), true/false flags (`bool`), or the absence of a value (`None`) — and defines which operations are valid on it.',
    simpleWords: 'Python needs to know whether `42` is a number you can multiply or `"42"` is text you can print in a sentence.',
    whyItMatters: [
      'Prevents bugs: Adding text `"5"` to integer `3` fails loudly instead of silently producing wrong math.',
      'Memory efficiency: Picking compact numeric types (`int32`, `float32`) saves gigabytes in large ML datasets.',
      'Data cleaning: Real CSV files often load numbers as strings that must be cast before analysis.',
    ],
  },
  'python/operators': {
    definition: 'Operators are special symbols (`+`, `-`, `*`, `/`, `//`, `%`, `**`, `==`, `and`, `or`, `in`) that perform arithmetic, comparison, logical, assignment, or membership computations on values and variables.',
    simpleWords: 'If variables are the nouns in Python, operators are the verbs that add, compare, combine, and test them.',
    whyItMatters: [
      'Math translation: Powers formulas from percentages and distance to gradient descent updates.',
      'Control flow: Comparison and logical operators drive every `if` condition and loop termination.',
      'Edge-case safety: Knowing `/` (float division) vs `//` (floor) vs `%` (modulo) avoids classic off-by-one bugs.',
    ],
  },
  'python/loops': {
    definition: 'Loops (`for` and `while`) execute a block of code repeatedly — either once per item in a sequence (`for`) or as long as a condition remains true (`while`) — with `break`, `continue`, and `pass` giving fine-grained flow control.',
    simpleWords: 'Instead of copy-pasting the same line 1,000 times, tell Python once what to do and let a loop repeat it for every item.',
    whyItMatters: [
      'Automation: Processes thousands of rows, files, API records, or training epochs effortlessly.',
      'Accumulation: Enables sums, counters, searches, rolling averages, and early stopping.',
    ],
  },
  'python/lists': {
    definition: 'A list is an ordered, mutable Python sequence (`[10, 20, 30]`) that stores items of any type, supports zero-based and negative indexing, slicing, and grows or shrinks dynamically in place.',
    simpleWords: 'Think of a list like a numbered shopping notepad where you can cross items off, insert new ones, reorder lines, or read item #3 anytime.',
    whyItMatters: [
      'Ubiquitous container: Returns rows, batches, predictions, and tokens across almost every Python library.',
      'Rich API: Built-in `.append()`, `.pop()`, `.sort()`, `.extend()`, and slicing handle daily tasks cleanly.',
    ],
  },
  'python/tuples': {
    definition: 'A tuple is an ordered, **immutable** Python sequence (`(1920, 1080)`) whose elements cannot be reassigned, added, or removed after creation.',
    simpleWords: 'A tuple is like a list sealed inside glass — you can read it anytime, unpack its values, and trust nothing will accidentally overwrite it.',
    whyItMatters: [
      'Safety: Protects fixed records like GPS coordinates, RGB colors, and database rows from accidental edits.',
      'Hashable keys: Tuples of immutable items can be used as dictionary keys or inside sets.',
    ],
  },
  'python/sets': {
    definition: 'A set is an unordered collection of **unique**, hashable elements (`{"ai", "ml"}`) optimized for O(1) membership checks and mathematical set operations (union, intersection, difference).',
    simpleWords: 'A set is like a guest list that automatically erases duplicate names and answers "is Priya on the list?" instantaneously.',
    whyItMatters: [
      'Speed: Checking `x in my_set` stays instant even with a million items, unlike scanning a list.',
      'Deduplication: Removes duplicate IDs, tags, or vocabulary words in one line.',
    ],
  },
  'python/dictionaries': {
    definition: 'A dictionary (`{"name": "Riya", "score": 95}`) is an ordered hash map storing unique keys paired with values, providing near-constant O(1) lookups, inserts, and updates by key.',
    simpleWords: 'Like a phonebook or JSON object — look up a label (key) directly to get its stored detail (value) without scrolling from line 1.',
    whyItMatters: [
      'API & JSON native: Maps 1-to-1 to REST payloads, LLM tool-call arguments, and configuration files.',
      'Counting & indexing: Powers word frequency counters, caches, and grouping logic.',
    ],
  },
  'python/numpy': {
    definition: 'NumPy (Numerical Python) provides fast, contiguous N-dimensional arrays (`ndarray`) plus vectorized C-backed math, broadcasting, linear algebra, and random sampling.',
    simpleWords: 'Instead of looping over numbers slowly one by one in pure Python, NumPy computes on entire rows, matrices, and tensors in one lightning-fast step.',
    whyItMatters: [
      'Speed: Vectorized operations run 10×–100× faster than equivalent Python `for` loops.',
      'AI foundation: Pandas, scikit-learn, SciPy, PyTorch, and TensorFlow all mirror NumPy’s array model.',
    ],
  },
  'python/pandas': {
    definition: 'Pandas is Python’s primary library for working with labeled tabular data (`Series` and `DataFrame`) — offering Excel/CSV/SQL loading, filtering, joins, missing-value cleaning, and GroupBy aggregations.',
    simpleWords: 'Pandas is like a programmable super-spreadsheet that handles millions of rows cleanly without crashing or losing your steps.',
    whyItMatters: [
      'EDA workhorse: Turns messy raw CSV files into clean feature tables ready for ML models.',
      'Reproducibility: Every cleaning step lives in readable, version-controlled code.',
    ],
  },

  // === LANGCHAIN HANDS ON (Agentic AI) ===
  'agentic-ai/getting-started-langchain-openai': {
    definition: 'LangChain is an open-source orchestration framework for connecting Large Language Models (such as OpenAI’s GPT models) to external data sources, prompt templates, memory, and tools using modular, composable components.',
    simpleWords: 'Instead of manually gluing together raw HTTP calls, text chunkers, vector databases, and chat history every time you build an AI app, LangChain gives you ready-made plug-in building blocks.',
    whyItMatters: [
      'Provider portability: Swap OpenAI, Anthropic, Google Gemini, Groq, or local Ollama models with minimal code changes.',
      'Composable architecture: Connect loaders, splitters, embeddings, retrievers, and parsers consistently.',
      'Production observability: Pairs natively with LangSmith for tracing prompts, latency, and token costs.',
    ],
    analogy: 'Think of LangChain like a modular LEGO kit for AI apps — snap together a chat model brick, a prompt brick, a PDF loader brick, and a vector store brick instead of molding plastic from scratch.',
    applications: ['Document Q&A assistants over PDFs and wikis.', 'Customer support bots with tool calling.', 'Automated summarization and extraction pipelines.'],
  },
  'agentic-ai/important-components-langchain': {
    definition: 'LangChain organizes AI applications into reusable building blocks: Chat Models, Prompt Templates, Output Parsers, Document Loaders, Text Splitters, Embeddings, Vector Stores, Retrievers, Chains (LCEL), and Agents/Tools.',
    simpleWords: 'Every RAG or agent app follows a clear assembly line: load documents → split them → embed them → store them → retrieve relevant parts → prompt the LLM → parse the output.',
    whyItMatters: [
      'Separation of concerns: Swap one component (e.g. ChromaDB → Pinecone) without rewriting your prompts.',
      'Shared mental model: Makes debugging retrieval vs prompting failures fast and systematic.',
    ],
  },
  'agentic-ai/data-ingestion-doc-loaders': {
    definition: 'Document Loaders extract text and structured metadata (source path, page number, URL, title) from PDFs, TXT/Markdown files, web pages, CSVs, arXiv papers, and Wikipedia into standardized LangChain `Document` objects.',
    simpleWords: 'Before an AI can read your company PDFs or website, Document Loaders turn every messy file format into clean uniform cards containing `page_content` and `metadata`.',
    whyItMatters: [
      'Citation tracking: Preserving source & page metadata lets your RAG app cite exact answers.',
      'Security filtering: Metadata enables department/tenant access control during retrieval.',
    ],
  },
  'agentic-ai/recursive-character-text-splitter': {
    definition: 'The Recursive Character Text Splitter breaks long documents into fixed-budget chunks by trying natural separators in order — paragraphs (`\\n\\n`), lines (`\\n`), spaces (` `), and finally characters — while keeping configurable overlap between adjacent chunks.',
    simpleWords: 'Instead of slicing right through the middle of a sentence or word, it cuts cleanly at paragraph breaks first and keeps a small repeat buffer so context is never lost at the edge.',
    whyItMatters: [
      'Default best practice: Almost always outperforms naive fixed-character slicing on prose.',
      'Preserves meaning: Keeps complete thoughts intact inside each embedding vector.',
    ],
  },
  'agentic-ai/character-text-splitter': {
    definition: 'The Character Text Splitter divides text along a single chosen separator string (default `\\n\\n`) and merges pieces up to a target `chunk_size` with optional `chunk_overlap`.',
    simpleWords: 'It is the simplest chunker — cut strictly at one divider character and pack pieces together until the box is full.',
    whyItMatters: [
      'Simplicity: Useful for clean, uniformly formatted logs or double-newline-separated notes.',
      'Trade-off awareness: If a paragraph exceeds `chunk_size`, it cannot gracefully fall back to sentences like the recursive splitter does.',
    ],
  },
  'agentic-ai/html-header-text-splitter': {
    definition: 'The HTML Header Text Splitter parses DOM heading tags (`<h1>`, `<h2>`, `<h3>`) to split web pages and documentation along logical section boundaries while attaching each section’s heading hierarchy as metadata.',
    simpleWords: 'It reads a web page the way a human scans a table of contents — keeping every heading attached to the paragraphs underneath it.',
    whyItMatters: [
      'Better retrieval context: Every chunk knows its exact section title (e.g., `H1: Billing > H2: Refunds`).',
      'Cleaner web RAG: Avoids mixing navigation bars or unrelated footer sections into one chunk.',
    ],
  },
  'agentic-ai/recursive-json-text-splitter': {
    definition: 'The Recursive JSON Text Splitter breaks deeply nested JSON payloads into bounded-size valid JSON chunks without severing parent key paths or producing malformed syntax.',
    simpleWords: 'Slicing API JSON like plain text breaks brackets and hides which key a value belongs to; the JSON splitter keeps every chunk structured and meaningful.',
    whyItMatters: [
      'Structured RAG: Essential when indexing OpenAPI specs, product catalogs, or nested database exports.',
      'Preserves schema context: Keeps nested key names intact for accurate semantic search.',
    ],
  },
  'agentic-ai/openai-embeddings-intro': {
    definition: 'OpenAI Embeddings convert text strings into fixed-length dense floating-point vectors (such as 1,536 or 3,072 dimensions) where semantically similar phrases sit close together in vector space.',
    simpleWords: 'An embedding model translates every sentence into a GPS coordinate for meaning — "reset password" and "recover login" land right next to each other on the map.',
    whyItMatters: [
      'Semantic search: Finds relevant answers even when the user uses completely different wording.',
      'Dimension tuning: Modern models support shrinking output dimensions to cut vector-DB storage and speed up search.',
    ],
  },
  'agentic-ai/ollama-embeddings': {
    definition: 'Ollama Embeddings compute dense semantic text vectors **locally on your own CPU or GPU** using open-weight embedding models (such as `nomic-embed-text` or `mxbai-embed-large`) without calling external cloud APIs.',
    simpleWords: 'Run your own private meaning-translator directly on your laptop — zero per-token API bills and zero sensitive documents leaving your machine.',
    whyItMatters: [
      'Data privacy: Ideal for regulated healthcare, legal, or confidential internal documents.',
      'Zero API cost: Experiment freely on thousands of local PDF chunks while learning or prototyping.',
    ],
  },
  'agentic-ai/huggingface-embeddings': {
    definition: 'Hugging Face Embeddings integrate open-source SentenceTransformers and BGE/E5 models into LangChain so you can generate high-quality semantic vectors locally, in Docker, or on private GPU servers.',
    simpleWords: 'Lets you pick the exact best open-source embedding model from the Hugging Face Hub — tuned for English, multilingual text, code, or medical notes.',
    whyItMatters: [
      'Model choice: Access top open-weight benchmarks tailored to specific languages and domains.',
      'No vendor lock-in: Pin exact model revisions for reproducible RAG evaluation.',
    ],
  },
  'agentic-ai/vector-stores-faiss': {
    definition: 'FAISS (Facebook AI Similarity Search) is a high-speed C++/Python library for indexing and searching dense embedding vectors locally in RAM or saved on disk using exact or approximate nearest-neighbor algorithms.',
    simpleWords: 'Think of FAISS as a blazing-fast local index card sorter that finds the 3 closest meaning vectors out of a million in milliseconds.',
    whyItMatters: [
      'Zero external server: Great for fast prototypes, local RAG scripts, and batch similarity lookups.',
      'Scale: Supports quantized and IVF/HNSW indexes for massive embedding collections.',
    ],
  },
  'agentic-ai/vector-store-retriever-chroma': {
    definition: 'ChromaDB is an open-source, developer-friendly vector database that stores embeddings alongside document text and filterable metadata locally or in client-server mode, exposed cleanly in LangChain via `.as_retriever()`.',
    simpleWords: 'Unlike a plain index file, ChromaDB acts like a mini database: persist collections to disk, filter by tags like `dept="hr"`, and retrieve top-k or diverse MMR matches cleanly.',
    whyItMatters: [
      'Metadata filtering: Restrict search results by file, date, author, or user permission.',
      'Retriever abstraction: `.as_retriever()` plugs straight into LangChain LCEL chains and LangGraph nodes.',
    ],
  },

  // === RAG, AGENTS, GENAI & MCP CORE ===
  'rag/vector-databases-and-embeddings': {
    definition: 'A Vector Database stores high-dimensional numerical embeddings and accelerates nearest-neighbor search by **semantic meaning** rather than exact keyword strings, supporting hybrid search and metadata filtering.',
    simpleWords: 'Traditional SQL finds exact words ("password"). Vector databases find similar *ideas* ("account recovery", "forgot login").',
    whyItMatters: [
      'Backbone of RAG: Enables fast top-k retrieval across millions of enterprise document chunks.',
      'Hybrid precision: Combines dense meaning vectors with keyword/BM25 and metadata ACL filters.',
    ],
  },
  'rag/apis-foundation-ai-integration': {
    definition: 'APIs (Application Programming Interfaces) are structured contracts allowing AI applications and agents to read live data and perform real actions inside external software — CRMs, databases, calendars, payment gateways, email, and cloud storage.',
    simpleWords: 'Without APIs, an AI can only chat inside a box. APIs give the AI eyes to inspect live systems and hands to get real work done.',
    whyItMatters: [
      'Real-time grounding: Queries live order status, inventory, or calendars instead of guessing.',
      'Workflow automation: Turns insights into completed tasks with confirmation and audit trails.',
    ],
  },
  'rag/ai-memory-systems': {
    definition: 'AI Memory Systems allow language models to retain context beyond a single stateless call — combining **short-term memory** (recent conversation messages and task state) with **long-term memory** (persistent user preferences, past summaries, and business knowledge).',
    simpleWords: 'Short-term memory remembers what you said 2 messages ago. Long-term memory remembers your preferred language, role, and past projects next month.',
    whyItMatters: [
      'Natural multi-turn UX: Eliminates forcing users to repeat context every turn.',
      'Cost control: Smart trimming and summarization keep active windows concise and fast.',
    ],
  },
  'rag/ai-security-and-governance': {
    definition: 'AI Security & Governance protect LLM applications from prompt injection, sensitive data leakage, unauthorized tool execution, model misuse, and compliance violations using authentication, RBAC, encryption, guardrails, and audit logging.',
    simpleWords: 'Any time an AI reads untrusted emails/PDFs or triggers real APIs, security ensures attackers cannot trick it into leaking secrets or breaking rules.',
    whyItMatters: [
      'Trust & compliance: Mandatory for enterprise healthcare, finance, and customer-facing deployments.',
      'Defense in depth: Enforces permissions in backend code, never solely inside a system prompt.',
    ],
  },
  'rag/core-layers-ai-architecture': {
    definition: 'Modern AI-native applications follow a 7-layer architecture: **User Interface**, **Application Layer**, **Agent Layer**, **LLM Layer**, **Retrieval Layer**, **Data Layer**, and **Infrastructure Layer**.',
    simpleWords: 'Think of it like a well-organized building: UI is the lobby, Application handles business rules, Agent plans work, LLM reasons, Retrieval fetches docs, Data stores knowledge, and Infrastructure provides power and GPUs.',
    whyItMatters: [
      'Balances 5 goals simultaneously: Intelligence, Reliability, Security, Performance, and Cost.',
      'Modular evolution: Upgrade your LLM or vector store independently without rebuilding the UI.',
    ],
  },
  'genai/how-chatgpt-is-trained': {
    definition: 'Modern instruction-following LLMs like ChatGPT are trained in three distinct stages: **Pretraining** (self-supervised next-token prediction on vast text), **Supervised Fine-Tuning (SFT)** (learning helpful assistant formatting from curated examples), and **Alignment (RLHF / DPO)** (steering toward helpful, honest, and safe preferences).',
    simpleWords: 'Stage 1 reads the internet to learn language and facts. Stage 2 learns how to answer questions politely. Stage 3 practices picking answers humans actually prefer.',
    whyItMatters: [
      'Clarifies behavior: Explains why base models merely autocomplete text while chat models follow instructions.',
      'Cost perspective: Pretraining costs millions; LoRA/SFT alignment on a pretrained base is vastly cheaper.',
    ],
  },
  'genai/chromadb-mastery': {
    definition: 'ChromaDB is a lightweight, open-source vector database built for LLM applications that lets you persist document collections locally, plug in any embedding function, query by semantic similarity, and apply rich metadata `where` filters.',
    simpleWords: 'Your go-to starter vector database: install with pip, store embeddings in a folder on disk, and query meaning in 5 lines of Python.',
    whyItMatters: [
      'Fast local iteration: Zero cloud account required while building and testing RAG pipelines.',
      'Flexible filters: Filter by filename, page, topic, or access role right inside the query.',
    ],
  },
  'genai/pinecone-mastery': {
    definition: 'Pinecone is a fully managed, serverless vector database engineered for low-latency production similarity search across millions to billions of embeddings using isolated **namespaces** and metadata filtering.',
    simpleWords: 'When your local Chroma folder outgrows one laptop, Pinecone runs your vector search reliably in the cloud with automatic scaling.',
    whyItMatters: [
      'Zero ops overhead: Serverless scaling with predictable p95 query latency.',
      'Multi-tenancy: Namespaces isolate separate customers or knowledge bases cleanly.',
    ],
  },
  'genai/weaviate-mastery': {
    definition: 'Weaviate is an open-source, schema-driven vector database featuring built-in **hybrid search** (fusing BM25 keyword scores with dense vector similarity), GraphQL/REST APIs, and modular vectorizers.',
    simpleWords: 'Combines smart meaning search AND exact keyword search out of the box — great when users search both natural questions and exact SKU codes.',
    whyItMatters: [
      'Hybrid recall: Consistently outperforms pure vector search on exact technical terminology.',
      'Deployment freedom: Self-host in Docker/Kubernetes or use Weaviate Cloud.',
    ],
  },
  'agentic-ai/corrective-rag-theory': {
    definition: 'Corrective RAG (CRAG) adds a **document-relevance grader** after retrieval: if stored chunks are irrelevant or low-confidence, the graph rewrites the query and falls back cleanly to live web search (e.g., Tavily) before generating an answer.',
    simpleWords: 'Instead of blindly trusting whatever junk the vector database returned, CRAG checks the pages first — and if they don’t answer the question, it searches the live web!',
    whyItMatters: [
      'Dramatically fewer bad RAG answers: Catches missing or stale internal docs automatically.',
      'Controlled fallback: Only hits slower/paid web APIs when local retrieval falls short.',
    ],
  },
  'agentic-ai/adaptive-rag-theory': {
    definition: 'Adaptive RAG places a **query router** in front of retrieval to classify each incoming question — sending casual/general queries straight to the LLM, domain questions to the vector store, and time-sensitive queries to live web search.',
    simpleWords: 'A smart receptionist at the front desk: simple greetings go straight through, company policy questions go to the filing room, and today’s news goes to the web.',
    whyItMatters: [
      'Lower latency & cost: Avoids unnecessary vector searches on trivial queries.',
      'Higher accuracy: Picks the best knowledge source per question type automatically.',
    ],
  },
  'agentic-ai/vectorless-rag-pageindex': {
    definition: 'Vectorless RAG (such as PageIndex) skips chunking and embedding vectors altogether — instead indexing a document’s hierarchical table-of-contents tree and using LLM reasoning to navigate straight to the exact relevant pages.',
    simpleWords: 'Rather than chopping a 300-page financial report into random confetti and guessing with math distances, it opens the Table of Contents like a human analyst and jumps straight to Chapter 4, page 82!',
    whyItMatters: [
      'Preserves structure: Avoids breaking tables, cross-references, and multi-page arguments.',
      'Explainable retrieval: Shows the exact reasoning path taken through the document tree.',
    ],
  },
  'agentic-ai/guardrails-with-langchain': {
    definition: 'Guardrails are programmable input and output validation layers that sit around an LLM or agent to detect prompt injection, mask PII (emails, card numbers), block off-topic abuse, and enforce safe structured responses.',
    simpleWords: 'Safety bumpers on both ends of your AI: check what users send *in*, and double-check what the AI sends *out* before anyone sees it.',
    whyItMatters: [
      'Prevents leaks: Redacts secrets/PII before logs or external APIs ever touch them.',
      'Brand & legal safety: Enforces policy compliance consistently regardless of prompt tricks.',
    ],
  },
  'agentic-ai/llm-gateways-implementation': {
    definition: 'An LLM Gateway is a centralized proxy layer sitting between your applications and multiple model providers — handling unified API routing, automatic failover, rate limiting, caching, token budgets, key security, and observability.',
    simpleWords: 'Instead of every microservice juggling its own OpenAI, Claude, and Gemini keys directly, every app calls one smart front door that handles retries, backups, and billing caps.',
    whyItMatters: [
      'High availability: Automatically fails over to a backup model when a provider experiences an outage.',
      'Cost governance: Tracks spend per team/app and caches repeated prompts.',
    ],
  },
  'mcp/mcp-introduction': {
    definition: 'The Model Context Protocol (MCP) is an open, vendor-neutral standard that connects AI applications (Hosts) to external tools, files, databases, and APIs (Servers) through one universal JSON-RPC interface.',
    simpleWords: 'MCP is like USB-C for AI: instead of writing custom connector code for every AI app and every tool, both sides speak one shared plug-and-play language.',
    whyItMatters: [
      'Eliminates N×M glue code: One MCP server works across Claude Desktop, Cursor, IDEs, and LangGraph.',
      'Safer integrations: Standardizes schema discovery, consent prompts, and permission boundaries.',
    ],
  },
  'mcp/mcp-core-components': {
    definition: 'MCP defines three clear roles: the **Host** (user-facing AI application like Claude Desktop or Cursor), the **Client** (protocol manager maintaining a 1:1 session per server inside the host), and the **Server** (lightweight service exposing Tools, Resources, and Prompts).',
    simpleWords: 'The Host is the laptop app you use, the Client is the USB controller inside it, and the Server is the device you plug in (like GitHub, Slack, or SQLite).',
    whyItMatters: [
      'Clean isolation: Each server runs in its own sandboxed boundary with scoped permissions.',
      'Composable architecture: One Host can connect to many specialized MCP Servers simultaneously.',
    ],
  },
  'mcp/mcp-primitives-tools-resources-prompts': {
    definition: 'Every MCP Server exposes up to three core primitives: **Tools** (executable actions callable by the LLM), **Resources** (passive read-only data addressable by URI), and **Prompts** (reusable parameterized instruction templates).',
    simpleWords: 'Tools *do* things (`search_db`, `create_issue`), Resources *show* things (`docs://policy.md`), and Prompts *reuse* great instructions (`review_pr`).',
    whyItMatters: [
      'Clear safety boundary: Read-only Resources avoid triggering action approvals unnecessarily.',
      'Reusable UX: Teams share proven prompt templates directly alongside their tool servers.',
    ],
  },
};
