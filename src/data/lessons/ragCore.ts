import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const RAG_CORE_LESSONS: Record<string, LessonContent> = {
  'rag/rag-architecture': defineLesson({
    slug: 'rag-architecture',
    moduleSlug: 'rag',
    sectionNumber: 66,
    sectionSlug: 'rag-architecture-section',
    title: 'RAG Architecture',
    subtitle: 'Ground LLMs in proprietary, real-time documents using embeddings and vector retrieval.',
    difficulty: 'Intermediate',
    readTimeMinutes: 13,
    keywords: ['RAG', 'retrieval', 'embeddings', 'vector search', 'grounding', 'hallucination'],
    objectives: [
      'Explain why standalone LLMs hallucinate or miss private company knowledge.',
      'Trace the full RAG flow: User Query → Embedding Model → Vector Search → Relevant Documents → LLM → Final Response.',
      'Build a working pure-Python mini RAG retriever using cosine similarity.',
    ],
    introduction:
      'Retrieval-Augmented Generation (RAG) is the standard enterprise pattern for making Large Language Models accurate on private, up-to-date information. Instead of retraining a giant model whenever a PDF or policy changes, RAG fetches only the most relevant snippets at question time and feeds them to the LLM as grounded context.',
    simpleExplanation:
      'An LLM without RAG takes a closed-book exam using only its memory — so it sometimes guesses! RAG turns it into an open-book exam: look up the exact right paragraphs from your documents first, then write a clear answer based strictly on what you found.',
    whyImportant:
      'Solves four core LLM limitations identified in modern AI architecture: knowledge cutoffs, hallucinations, lack of proprietary enterprise data, and missing real-time updates.',
    analogy:
      'Like a skilled reference librarian who quickly pulls the 3 exact pages answering your question from a 10,000-book library, hands them to a writer, and asks the writer to summarize using only those pages.',
    realWorldApplications: [
      'Enterprise internal knowledge assistants and HR/policy bots.',
      'Customer support copilots grounded in product manuals and release notes.',
      'Legal, medical, and financial document analysis with verifiable citations.',
      'AI search engines answering questions over live websites and APIs.',
    ],
    conceptualSteps: [
      { title: 'Ingest & Embed Documents (Offline)', detail: 'Split PDFs/docs into clean chunks, convert each chunk into a dense embedding vector, and store it with metadata inside a vector database.' },
      { title: 'Embed the User Query (Online)', detail: 'Run the incoming question through the exact same embedding model so query and documents share one semantic vector space.' },
      { title: 'Vector Similarity Search', detail: 'Retrieve the top-k closest document chunks via cosine similarity (optionally combined with BM25 keyword search + metadata filters).' },
      { title: 'Prompt Assembly & Generation', detail: 'Inject the retrieved snippets into the LLM system prompt alongside instructions to cite sources and admit when evidence is missing.' },
    ],
    mathIntuition:
      'Retrieval ranks candidate document chunks by angular closeness between the query vector A and each document vector B using Cosine Similarity. Vectors pointing in nearly the same semantic direction score close to +1.0 regardless of document length.',
    formulas: [FORMULAS.cosineSimilarity, FORMULAS.tfidf],
    workedExamples: [
      {
        title: 'Semantic Match Without Identical Words',
        problem: 'User asks: "How do I reset my password?" Stored doc is titled "Credential recovery instructions."',
        steps: [
          'Exact SQL keyword match misses the doc because neither "reset" nor "password" appears.',
          'Embedding model maps both sentences to nearby vectors (cosine similarity ≈ 0.89).',
          'Top-k retrieval hands the recovery guide to the LLM, producing an accurate cited answer.',
        ],
        result: 'Grounded answer returned even with zero exact word overlap.',
      },
    ],
    codeExample: {
      title: 'Mini RAG Retriever & Grounded Prompt Builder',
      filename: 'mini_rag.py',
      code: `import math

# Simulated knowledge base (term-weight vectors stand in for dense embeddings)
docs = [
    {"id": "D1", "text": "Account recovery guide: click Forgot Password to email a reset link."},
    {"id": "D2", "text": "Billing policy: invoices are emailed on the first business day each month."},
    {"id": "D3", "text": "Security FAQ: enable two-factor authentication (2FA) for login protection."},
]

def embed(text: str, vocab: list[str]) -> list[float]:
    words = text.lower().replace(":", "").replace(".", "").split()
    return [float(words.count(w)) for w in vocab]

def cosine(a: list[float], b: list[float]) -> float:
    dot = sum(x * y for x, y in zip(a, b))
    na = math.sqrt(sum(x * x for x in a))
    nb = math.sqrt(sum(y * y for y in b))
    return dot / (na * nb) if na and nb else 0.0

vocab = sorted({w for d in docs for w in d["text"].lower().replace(":", "").replace(".", "").split()})
query = "password reset login recovery"
q_vec = embed(query, vocab)

ranked = sorted(
    ((round(cosine(q_vec, embed(d["text"], vocab)), 3), d) for d in docs),
    key=lambda x: -x[0],
)

print("Top retrieved chunks:")
for score, doc in ranked:
    print(f"  [{doc['id']}] score={score:.3f} -> {doc['text']}")

top_doc = ranked[0][1]
print("\\nGrounded LLM Prompt:")
print(f"Context [{top_doc['id']}]: {top_doc['text']}\\nQuestion: {query}\\nAnswer using ONLY the context above.")`,
      lineByLine: [
        { line: 'docs = [...]', explanation: 'Stores enterprise knowledge chunks with stable IDs for citations.' },
        { line: 'def cosine(a, b):', explanation: 'Computes cosine similarity safely, guarding against zero-length vectors.' },
        { line: 'ranked = sorted(..., key=lambda x: -x[0])', explanation: 'Ranks candidate chunks from most semantically relevant to least.' },
        { line: 'Answer using ONLY the context above.', explanation: 'System instruction that sharply reduces hallucination.' },
      ],
      expectedOutput: `Top retrieved chunks:
  [D1] score=0.426 -> Account recovery guide: click Forgot Password to email a reset link.
  [D3] score=0.167 -> Security FAQ: enable two-factor authentication (2FA) for login protection.
  [D2] score=0.000 -> Billing policy: invoices are emailed on the first business day each month.

Grounded LLM Prompt:
Context [D1]: Account recovery guide: click Forgot Password to email a reset link.
Question: password reset login recovery
Answer using ONLY the context above.`,
      outputExplanation: 'The retriever isolates D1 as the strongest match, ignores irrelevant billing docs (score 0.000), and builds a clean grounded prompt with source ID `[D1]`.',
    },
    diagram: {
      kind: 'rag-architecture',
      title: 'Retrieval-Augmented Generation (RAG) Architecture',
      caption: 'From the attached guide: User Query → Embedding Model → Vector Search → Relevant Documents → LLM → Final Response.',
    },
    advantages: [
      'Dramatically reduces hallucinations by grounding answers in retrieved sources.',
      'Updates instantly when documents change — zero expensive LLM fine-tuning needed.',
      'Enables verifiable inline citations and per-user document access control.',
    ],
    disadvantages: [
      'Quality depends heavily on chunking, embedding quality, and retrieval recall.',
      'Adds extra latency and vector-database infrastructure to operate.',
    ],
    whenToUse: [
      'Private company docs, rapidly changing data, compliance-heavy domains requiring citations.',
    ],
    whenNotToUse: [
      'Pure creative writing or tiny static prompts that already fit cleanly inside one system prompt.',
    ],
    comparisons: [
      { concept: 'RAG vs Fine-Tuning', thisTopic: 'Injects fresh external facts at query time with citations.', relatedTopic: 'Bakes tone, style, or task format into model weights.', whenToPrefer: 'Prefer RAG for facts/freshness; fine-tuning for specialized behavior.' },
      { concept: 'RAG vs Plain Chatbot', thisTopic: 'Open-book grounded answers from your knowledge base.', relatedTopic: 'Closed-book generation limited by training cutoff.', whenToPrefer: 'Always use RAG for enterprise Q&A.' },
    ],
    commonMistakes: [
      { mistake: 'Using different embedding models at index time vs query time', fix: 'Store the embedding model version and re-index whenever you switch models.' },
      { mistake: 'Dumping 20 giant irrelevant chunks into the prompt', fix: 'Retrieve fewer high-signal chunks and apply reranking + metadata filters.' },
    ],
    bestPractices: [
      'Always enforce document-level permissions via metadata filtering BEFORE sending chunks to the LLM.',
      'Combine dense vector search with keyword BM25 search (hybrid retrieval).',
      'Track faithfulness and context recall on a golden eval set of real user questions.',
    ],
    exercises: [
      { title: 'Add a New Policy Chunk', prompt: 'Add a fourth document about refund policy and query "how do I get my money back". Observe whether lexical vectors miss synonyms!', hint: 'Contrast exact words vs real dense embeddings.', solutionExplanation: 'Exposes why production RAG uses neural embedding models instead of bag-of-words counts.' },
      { title: 'Add a Similarity Threshold', prompt: 'Filter out retrieved docs scoring below `0.20` and reply `"I could not find this in the knowledge base."` when empty.', hint: '`if not hits:` fallback.', solutionExplanation: 'Abstaining gracefully beats fabricating answers on off-topic questions!' },
      { title: 'Include Metadata Filtering', prompt: 'Add `"dept": "security"` to each doc and filter to only matching departments before ranking.', hint: 'Filter list before calling `cosine()`.', solutionExplanation: 'Mirrors real RBAC/tenant isolation in enterprise vector databases.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Draw the 6 steps of RAG from query to final answer.', hint: 'Query → ? → ? → ? → LLM → Response.', answer: 'User Query → Embedding Model → Vector Search → Relevant Documents → LLM → Final Response.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Explain the difference between RAG and fine-tuning using one concrete business example.', hint: 'Changing HR policies vs teaching medical shorthand.', answer: 'Use RAG when HR vacation rules update monthly; use fine-tuning to teach an LLM a specific JSON output style or domain tone.' }] },
      { level: 'Advanced', tasks: [{ question: 'Design a safe multi-tenant RAG architecture so User A never sees User B’s documents.', hint: 'Enforce ACL filters inside the vector DB query.', answer: 'Attach `tenant_id` and `role_ids` metadata to every chunk at ingestion and require mandatory pre-filter predicates on every retrieval call.' }] },
    ],
    fillInBlanks: [
      { sentence: 'RAG stands for Retrieval-_____ Generation.', answer: 'Augmented', hint: 'Starts with A.' },
      { sentence: 'The metric commonly used to compare normalized embedding vectors is _____ similarity.', answer: 'cosine', hint: 'Angle between two vectors.' },
    ],
    miniProject: {
      title: 'Personal Notes RAG Assistant',
      goal: 'Index a folder of your own `.md` study notes and answer questions with inline file citations.',
      steps: ['Split markdown files by heading with ~50-token overlap.', 'Embed chunks using a local or API embedding model.', 'Retrieve top-3 chunks, pass to an LLM, and display exact source filenames.'],
      deliverable: 'A working CLI or Streamlit Q&A assistant over your own knowledge base.',
    },
    mcqs: [
      { question: 'What is the primary problem RAG solves?', options: ['Slow GPU fans', 'LLMs lacking private/up-to-date knowledge and hallucinating', 'Replacing HTML', 'Compressing images'], correctIndex: 1, explanation: 'RAG grounds generation in retrieved external documents.' },
      { question: 'Why must query and document embeddings use the SAME embedding model?', options: ['Faster disk writes', 'So both live in the exact same vector space', 'Required by HTTP', 'Shorter strings'], correctIndex: 1, explanation: 'Vectors from different models are completely incompatible.' },
      { question: 'Which improves recall when users type exact product SKUs alongside natural questions?', options: ['Random sampling', 'Hybrid search (vector + keyword/BM25)', 'Larger temperature', 'Dropping metadata'], correctIndex: 1, explanation: 'BM25 catches exact codes while dense vectors catch meaning.' },
      { question: 'If cosine similarity between two unit vectors is 1.0, they are:', options: ['Opposite directions', 'Unrelated (90°)', 'Identical semantic direction', 'Zero length'], correctIndex: 2, explanation: 'cos(0°) = 1.0.' },
      { question: 'When should you prefer RAG over fine-tuning?', options: ['Changing daily knowledge with citations required', 'Adjusting writing style permanently', 'Teaching a new coding syntax from scratch', 'Reducing token size to zero'], correctIndex: 0, explanation: 'RAG handles fast-changing factual knowledge cleanly.' },
    ],
    interviewQuestions: [
      { question: 'Walk through the complete lifecycle of an enterprise RAG system.', answer: 'Offline: ingest → clean → chunk with overlap → embed → store with ACL metadata. Online: validate query → embed → hybrid search + metadata filter → optional rerank → assemble cited prompt → generate → evaluate faithfulness & log traces.', tip: 'Mention both offline indexing and online serving!' },
      { question: 'How do you debug a RAG system giving wrong answers?', answer: 'Separate retrieval failure from generation failure! Check first whether the right chunk appeared in top-k (context recall). If missing, fix chunking/embeddings/hybrid search; if present, tighten prompting/grounding or upgrade the reader model.', tip: 'Classic senior AI architect diagnostic.' },
      { question: 'How do you handle prompt injection hidden inside a retrieved PDF?', answer: 'Treat retrieved content strictly as untrusted data, delimit context clearly, strip tool permissions during pure Q&A, validate outputs, and apply least-privilege guardrails.', tip: 'Directly connects RAG to AI Security!' },
    ],
    summary: ['RAG grounds LLMs via Query → Embedding → Vector Search → Docs → LLM → Response.', 'Use hybrid search + metadata filtering for reliable enterprise recall.', 'Always debug retrieval quality separately from generation quality.'],
  }),

  'rag/ai-agents-fundamentals': defineLesson({
    slug: 'ai-agents-fundamentals',
    moduleSlug: 'rag',
    sectionNumber: 67,
    sectionSlug: 'agents-memory-workflows',
    title: 'AI Agents & Autonomous Workflows',
    subtitle: 'Go beyond single-turn chatbots with Planner, Memory, Tools, Executor, and Evaluator loops.',
    difficulty: 'Intermediate',
    readTimeMinutes: 12,
    keywords: ['AI agents', 'planner', 'memory', 'tools', 'executor', 'evaluator'],
    objectives: [
      'Distinguish reactive chatbots from goal-driven autonomous AI agents.',
      'Explain all 5 core agent components: Planner, Memory, Tools, Executor, Evaluator.',
      'Trace and run a step-bounded Python agent workflow loop.',
    ],
    introduction:
      'A standard chatbot receives one question and returns one paragraph. An **AI Agent** receives a high-level *goal* — like "create a market research report" — breaks it into steps, calls external tools, inspects intermediate results, fixes mistakes, and iterates until the objective is met.',
    simpleExplanation:
      'A chatbot is like a knowledgeable friend who only talks. An agent is like a capable assistant with a checklist (Planner), notebook (Memory), browser/calendar/calculator (Tools), hands (Executor), and quality checker (Evaluator).',
    whyImportant:
      'Powers modern coding assistants, automated research pipelines, customer-service action takers, and enterprise workflow automation.',
    analogy:
      'Cooking dinner from a goal ("make pasta"): plan steps → check pantry memory → use stove/knife tools → taste and adjust seasoning (evaluate) → serve!',
    realWorldApplications: [
      'Market research workflows: search → gather → analyze → report → deliver.',
      'AI coding agents editing files, running tests, and fixing failures.',
      'IT support agents diagnosing tickets and safely triggering runbooks.',
    ],
    conceptualSteps: [
      { title: 'Planner', detail: 'Breaks the user’s high-level goal into concrete sub-tasks.' },
      { title: 'Memory', detail: 'Tracks conversation history, intermediate facts, and user preferences.' },
      { title: 'Tools & Executor', detail: 'Invokes APIs, SQL databases, search engines, or Python interpreters safely.' },
      { title: 'Evaluator', detail: 'Checks whether each output meets quality criteria — otherwise loops or escalates.' },
    ],
    mathIntuition:
      'Agents behave as bounded Markov decision loops: at step t, policy π selects action aₜ from state sₜ = (goal, memory, tool observations), stopping when Evaluator confirms done or when `t == max_steps`.',
    workedExamples: [
      {
        title: 'Market Research Report Agent',
        problem: 'Goal: "Create market research report on EV adoption."',
        steps: ['1. Search information (web/API tool).', '2. Gather data points into memory.', '3. Analyze findings (code/calculator).', '4. Generate report & evaluate citations.', '5. Deliver final output.'],
        result: 'Structured, verified report produced across multiple tool-assisted steps.',
      },
    ],
    codeExample: {
      title: 'Step-Bounded AI Agent Loop in Python',
      filename: 'agent_loop.py',
      code: `def tool_search(topic: str) -> str:
    db = {"ev": "Global EV share reached 18% of new car sales."}
    return db.get(topic, "No data found.")

def tool_summarize(text: str) -> str:
    return f"Executive Summary: {text} Growth continues rapidly."

def run_agent(goal: str, max_steps: int = 4):
    memory = []
    # Planner creates explicit ordered steps
    plan = [("search", "ev"), ("summarize", None)]

    for step_idx, (tool_name, arg) in enumerate(plan[:max_steps], start=1):
        print(f"[Step {step_idx}] Planner chose tool='{tool_name}'")
        # Executor invokes registered tool
        if tool_name == "search":
            obs = tool_search(arg)
        elif tool_name == "summarize":
            obs = tool_summarize(memory[-1])
        else:
            raise ValueError(f"Unknown tool: {tool_name}")

        memory.append(obs)
        print(f"  -> Observation: {obs}")

    # Evaluator checks completion
    done = len(memory) >= 2 and "Summary:" in memory[-1]
    print(f"\\n[Evaluator] Goal satisfied = {done}")
    return memory[-1]

print("\\nFinal Output:", run_agent("Create market research report on EV adoption"))`,
      lineByLine: [
        { line: 'plan = [("search", "ev"), ...]', explanation: 'Planner breaks the goal into explicit executable steps.' },
        { line: 'for step_idx ... in plan[:max_steps]', explanation: 'Hard `max_steps` cap prevents runaway infinite loops & token costs!' },
        { line: 'memory.append(obs)', explanation: 'Short-term memory feeds observations into the next step.' },
        { line: 'done = len(memory) >= 2 ...', explanation: 'Evaluator validates completion criteria before returning.' },
      ],
      expectedOutput: `[Step 1] Planner chose tool='search'
  -> Observation: Global EV share reached 18% of new car sales.
[Step 2] Planner chose tool='summarize'
  -> Observation: Executive Summary: Global EV share reached 18% of new car sales. Growth continues rapidly.

[Evaluator] Goal satisfied = True

Final Output: Executive Summary: Global EV share reached 18% of new car sales. Growth continues rapidly.`,
      outputExplanation: 'Shows the exact Planner → Tool → Executor → Memory → Evaluator pattern cleanly with bounded iteration.',
    },
    diagram: {
      kind: 'agent-workflow',
      title: 'AI Agent Core Architecture Loop',
      caption: 'Goal enters Planner → Memory provides context → Executor calls Tools → Evaluator verifies results or loops back.',
    },
    advantages: ['Automates complex multi-step workflows end to end.', 'Adapts dynamically when intermediate tool calls fail.'],
    disadvantages: ['Higher latency, token cost, and harder debugging than deterministic code.', 'Requires strict guardrails so agents cannot take destructive actions unapproved.'],
    whenToUse: ['Open-ended multi-step tasks needing external tool selection and verification.'],
    whenNotToUse: ['Simple fixed workflows where a normal 10-line Python script is cheaper, faster, and 100% deterministic.'],
    comparisons: [{ concept: 'Chatbot vs AI Agent', thisTopic: 'Plans, uses tools, evaluates, loops toward goals.', relatedTopic: 'Single-turn text generation only.', whenToPrefer: 'Use agents only when multi-step action or reasoning is genuinely required.' }],
    commonMistakes: [{ mistake: 'Running agent loops with no `max_steps` or cost budget', fix: 'Always enforce step limits, timeouts, and token caps.' }, { mistake: 'Allowing destructive actions (refunds, deletes, emails) without human approval', fix: 'Gate high-impact tools with human-in-the-loop confirmation.' }],
    bestPractices: ['Log every tool call, argument, observation, and latency for auditability.', 'Prefer minimal least-privilege tool schemas.', 'Start with deterministic workflows before adding autonomous loops.'],
    exercises: [
      { title: 'Add an Evaluator Retry', prompt: 'If observation contains `"No data found"`, return a polite retry/fallback message.', hint: 'Check inside the loop before summarizing.', solutionExplanation: 'Prevents garbage-in summarization when search fails.' },
      { title: 'Enforce Tool Allowlist', prompt: 'Pass an unknown tool name and verify your agent raises cleanly instead of calling arbitrary code.', hint: 'Explicit dict dispatch `TOOLS[name]`.', solutionExplanation: 'Security essential for tool-calling agents.' },
      { title: 'Track Step Costs', prompt: 'Add a simulated token counter stopping the agent once budget exceeds 1,000 tokens.', hint: 'Increment `tokens += 300` each step.', solutionExplanation: 'Protects production budgets from runaway loops.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'List the 5 core parts of an AI agent architecture.', hint: 'P, M, T, E, E.', answer: 'Planner, Memory, Tools, Executor, Evaluator.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Compare a deterministic pipeline vs an autonomous agent for sending monthly invoices.', hint: 'Reliability vs flexibility.', answer: 'Monthly invoicing has fixed exact rules — use a deterministic Python script, NOT an autonomous LLM agent!' }] },
      { level: 'Advanced', tasks: [{ question: 'Design safe human-in-the-loop approval for a customer support agent authorized to issue refunds.', hint: 'Threshold-based gating.', answer: 'Auto-draft ticket replies; require human click approval before calling the refund API above $50, logging user ID and justification.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The five core components of an AI agent are Planner, Memory, Tools, Executor, and _____.', answer: 'Evaluator', hint: 'Checks result quality.' },
      { sentence: 'Always bound agent loops with a strict _____ limit to prevent runaway costs.', answer: 'max_steps', hint: 'Also called iteration cap.' },
    ],
    mcqs: [
      { question: 'What separates an AI agent from a simple chatbot?', options: ['Larger font', 'Ability to plan, call tools, evaluate results, and iterate toward a goal', 'Offline HTML', 'No LLM needed'], correctIndex: 1, explanation: 'Agents combine reasoning with action-taking loops.' },
      { question: 'Which component checks whether the agent’s result meets quality goals?', options: ['CSS', 'Evaluator', 'Logo', 'Cache'], correctIndex: 1, explanation: 'Evaluator decides done vs retry/revise.' },
      { question: 'When should you NOT use an autonomous agent?', options: ['Research synthesis', 'Simple fixed arithmetic/cron workflow solvable deterministically', 'Interactive coding assistant', 'Dynamic troubleshooting'], correctIndex: 1, explanation: 'Deterministic code is faster, cheaper, and 100% reliable.' },
      { question: 'Why enforce `max_steps` on every agent loop?', options: ['Makes fonts bigger', 'Prevents infinite loops and runaway API bills', 'Disables memory', 'Replaces auth'], correctIndex: 1, explanation: 'Hard safety budget for production reliability.' },
      { question: 'Which tools require human-in-the-loop approval?', options: ['Read-only search', 'Destructive deletes, large payments, external sends', 'Counting words', 'Formatting JSON'], correctIndex: 1, explanation: 'High-impact irreversible actions need confirmation.' },
    ],
    interviewQuestions: [
      { question: 'Workflows vs Agents — how do you choose in production?', answer: 'Use predefined workflows when steps are known ahead of time (cheaper, predictable, testable). Reserve autonomous agents for dynamic tasks where the path depends on runtime discoveries.', tip: 'Balanced engineering judgment!' },
      { question: 'How do you evaluate an AI agent beyond final text quality?', answer: 'Score trajectory efficiency (steps taken), tool selection accuracy, error recovery, constraint compliance, latency, and cost per completed task.', tip: 'Shows real production eval rigor.' },
      { question: 'What is the biggest security risk when connecting agents to email/web tools?', answer: 'Indirect prompt injection — untrusted web/email text hijacking tool calls to exfiltrate private data. Defend with least-privilege tools, strict schema validation, and human approvals.', tip: 'Crucial GenAI security answer.' },
    ],
    summary: ['Agents unite Planner, Memory, Tools, Executor, and Evaluator.', 'Always enforce `max_steps`, token budgets, and least-privilege tools.', 'Prefer deterministic workflows when paths are already known.'],
  }),

  'rag/tool-calling-function-execution': defineLesson({
    slug: 'tool-calling-function-execution',
    moduleSlug: 'rag',
    sectionNumber: 68,
    sectionSlug: 'apis-and-tool-calling',
    title: 'Tool Calling & Function Execution',
    subtitle: 'Let LLMs request structured API actions safely while your backend controls real execution.',
    difficulty: 'Intermediate',
    readTimeMinutes: 12,
    keywords: ['tool calling', 'function calling', 'JSON schema', 'APIs', 'execution'],
    objectives: [
      'Trace the full flow: User Request → LLM → Tool Selection → API Execution → Result → Final Response.',
      'Understand that the LLM only emits structured JSON — your backend executes the function safely.',
      'Build a validated Python tool dispatcher with explicit schemas.',
    ],
    introduction:
      'An LLM by itself can only output text — it cannot read today’s weather, book a calendar invite, or query PostgreSQL. **Tool Calling** bridges text reasoning and real software by letting the LLM return structured JSON describing *which* function to call and *with what arguments*.',
    simpleExplanation:
      'The LLM fills out a neat order slip (`{"tool": "create_meeting", "time": "10:00"}`). Your trusted Python server checks the slip, runs the actual Calendar API, gets the confirmation back, and hands the result to the LLM to reply nicely to the user!',
    whyImportant: 'Transforms AI from a passive answer machine into an action-taking system integrated with CRMs, databases, payments, and email.',
    analogy: 'A restaurant waiter writes your order on a ticket and hands it to the kitchen — the waiter never walks into the stove to cook it alone.',
    realWorldApplications: ['Calendar scheduling ("Schedule meeting tomorrow").', 'CRM ticket updates and order status lookups.', 'Live SQL/analytics queries and email drafting.'],
    conceptualSteps: [
      { title: 'Register typed tool schemas', detail: 'Describe tool names, purpose, and exact JSON parameter types.' },
      { title: 'LLM selects tool + arguments', detail: 'Model returns structured JSON instead of freeform prose.' },
      { title: 'Backend validates & executes', detail: 'Verify user auth, validate argument bounds, run API safely.' },
      { title: 'Return result to LLM', detail: 'Model reads tool output and writes the final user-friendly confirmation.' },
    ],
    mathIntuition: 'Structured tool calling relies on constrained decoding / JSON schema validation to guarantee well-formed function arguments before backend execution.',
    workedExamples: [{ title: 'Calendar Invite Tool Call', problem: 'User: "Schedule meeting tomorrow at 2 PM with Maya."', steps: ['LLM emits `{"tool": "create_meeting", "args": {"with": "Maya", "time": "14:00"}}`.', 'Server checks calendar availability & calls Calendar API.', 'API returns `{"status": "booked", "id": "evt_42"}`.', 'LLM replies: "Booked with Maya tomorrow at 2 PM!"'], result: 'Safe, auditable API execution.' }],
    codeExample: {
      title: 'Safe Python Tool Dispatcher',
      filename: 'tool_dispatcher.py',
      code: `import json

def get_order_status(order_id: str) -> dict:
    orders = {"ORD-101": "Shipped (ETA 2 days)", "ORD-102": "Processing"}
    return {"order_id": order_id, "status": orders.get(order_id, "Not found")}

def schedule_meeting(title: str, time: str) -> dict:
    return {"event": title, "time": time, "confirmed": True}

ALLOWED_TOOLS = {
    "get_order_status": get_order_status,
    "schedule_meeting": schedule_meeting,
}

def execute_tool_call(raw_json: str) -> dict:
    call = json.loads(raw_json)
    name = call.get("tool")
    args = call.get("args", {})
    if name not in ALLOWED_TOOLS:
        raise PermissionError(f"Tool '{name}' is not allowed.")
    return ALLOWED_TOOLS[name](**args)

llm_output = '{"tool": "get_order_status", "args": {"order_id": "ORD-101"}}'
print("Tool result:", execute_tool_call(llm_output))

llm_event = '{"tool": "schedule_meeting", "args": {"title": "ML Sync", "time": "14:00"}}'
print("Tool result:", execute_tool_call(llm_event))`,
      lineByLine: [
        { line: 'ALLOWED_TOOLS = { ... }', explanation: 'Explicit allowlist guarantees the model can never invoke arbitrary functions.' },
        { line: 'if name not in ALLOWED_TOOLS:', explanation: 'Fails loudly on hallucinated or unauthorized tool names.' },
        { line: 'ALLOWED_TOOLS[name](**args)', explanation: 'Unpacks validated arguments cleanly into the real Python function.' },
      ],
      expectedOutput: `Tool result: {'order_id': 'ORD-101', 'status': 'Shipped (ETA 2 days)'}
Tool result: {'event': 'ML Sync', 'time': '14:00', 'confirmed': True}`,
      outputExplanation: 'Demonstrates clean, auditable separation between LLM JSON selection and safe backend API execution.',
    },
    diagram: { kind: 'tool-calling', title: 'Tool Calling & API Execution Flow', caption: 'User Request → LLM → Tool Selection (JSON) → API Execution (Backend) → Result → Final Response.' },
    advantages: ['Connects AI to live, authoritative data & real actions.', 'Type-safe and auditable when paired with allowlists & schemas.'],
    disadvantages: ['Bad tool descriptions cause wrong parameter guesses or wrong tool selection.'],
    whenToUse: ['Any live lookup, calculation, booking, CRM update, or database query.'],
    whenNotToUse: ['Never use `eval()` or expose raw admin shell access directly to LLM output!'],
    comparisons: [{ concept: 'RAG vs Tool Calling', thisTopic: 'Executes live APIs & real-time actions.', relatedTopic: 'Retrieves static/indexed document knowledge.', whenToPrefer: 'Combine both inside modern enterprise AI systems!' }],
    commonMistakes: [{ mistake: 'Trusting LLM arguments without backend auth/validation', fix: 'Always enforce user RBAC, ID ownership, and Pydantic/schema validation on your server.' }],
    bestPractices: ['Write crystal-clear tool docstrings & parameter descriptions.', 'Return concise, structured error messages so the model can self-correct.'],
    exercises: [
      { title: 'Block Unknown Tool', prompt: 'Pass `{"tool": "delete_db", "args": {}}` and verify `PermissionError` triggers.', hint: 'Allowlist check.', solutionExplanation: 'Never allow unapproved tool execution.' },
      { title: 'Add Weather Tool', prompt: 'Register `get_weather(city: str)` inside `ALLOWED_TOOLS` and test it.', hint: 'Follow the existing pattern.', solutionExplanation: 'Modular registry makes adding integrations effortless.' },
      { title: 'Validate Missing Order ID', prompt: 'Test an unknown ID `"ORD-999"` and confirm graceful error output.', hint: 'Already returns `"Not found"`.', solutionExplanation: 'Graceful tool results let LLMs answer honestly.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Who actually executes the API call: the LLM or your backend?', hint: 'Order slip analogy.', answer: 'Your backend server executes the API call after validating the JSON emitted by the LLM.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why are tool docstrings critical for accurate function calling?', hint: 'Prompting the selector.', answer: 'The LLM chooses tools and populates fields primarily from schema names, types, and descriptions.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain idempotency keys when an agent retries a payment/email tool call.', hint: 'Preventing duplicate charges.', answer: 'Attaching a unique request ID ensures network retries never double-charge or double-send an email.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Tool calling uses structured _____ schemas to specify allowed function arguments.', answer: 'JSON', hint: 'Starts with J.' },
      { sentence: 'Always check requested tool names against an explicit backend _____.', answer: 'allowlist', hint: 'Whitelist of safe tools.' },
    ],
    mcqs: [
      { question: 'What does an LLM output during a tool call?', options: ['Direct raw TCP packets', 'Structured JSON naming the tool and arguments', 'Compiled C binaries', 'Passwords'], correctIndex: 1, explanation: 'Your server validates and executes the JSON request.' },
      { question: 'Which is safest for dispatching tool calls in Python?', options: ['eval()', 'exec()', 'Explicit allowlist dictionary', 'shell=True'], correctIndex: 2, explanation: 'Allowlists block arbitrary code execution.' },
      { question: 'What happens if an API returns a timeout error to an agent?', options: ['Corrupts model weights', 'Return a structured error so the model retries or notifies user', 'Silent crash', 'Auto-deletes DB'], correctIndex: 1, explanation: 'Clean errors enable graceful recovery.' },
      { question: 'Why validate user permissions on the backend even if the prompt says "only your own orders"?', options: ['Prompts are untrusted and bypassable by prompt injection', 'Slower CPU', 'CSS styling', 'Required by JSON'], correctIndex: 0, explanation: 'Enforce security in server code, never just in prompts.' },
      { question: 'APIs transform AI from an information provider into:', options: ['A static image', 'An action-taking system', 'A slower database', 'A compiler'], correctIndex: 1, explanation: 'Key takeaway from the Architecture of Modern AI Systems guide.' },
    ],
    interviewQuestions: [
      { question: 'How do you prevent an LLM from accessing another user’s CRM record via tool calling?', answer: 'Never let the LLM pass `user_id` as a trusted argument — inject the authenticated session `user_id` strictly on the backend server inside the tool handler.', tip: 'Gold-standard security answer!' },
      { question: 'What do you do when an app has 100+ API tools?', answer: 'Use dynamic tool retrieval (semantic search over tool descriptions) to load only the top relevant 5–10 schemas into the prompt, keeping cost and selection errors low.', tip: 'Real enterprise scale pattern!' },
      { question: 'Why combine idempotency keys with write-action tools?', answer: 'Retries caused by timeouts or agent loops must not duplicate side effects like payments or tickets.', tip: 'Shows mature distributed-systems thinking.' },
    ],
    summary: ['LLMs emit JSON tool requests; your backend validates and executes them.', 'Enforce allowlists, backend auth, and schema validation.', 'APIs turn language models into real action-taking systems.'],
  }),

  'rag/multi-agent-architectures': defineLesson({
    slug: 'multi-agent-architectures',
    moduleSlug: 'rag',
    sectionNumber: 67,
    sectionSlug: 'agents-memory-workflows',
    title: 'Multi-Agent Architectures',
    subtitle: 'Coordinate specialized Research, Analysis, Writing, and Review agents for complex workflows.',
    difficulty: 'Advanced',
    readTimeMinutes: 12,
    keywords: ['multi-agent', 'orchestration', 'research agent', 'review agent', 'scalability'],
    objectives: ['Explain when splitting one giant prompt into specialized agents improves quality.', 'Trace the Research → Analysis → Writing → Review multi-agent pipeline.', 'Balance specialization gains against latency and coordination overhead.'],
    introduction: 'When a single agent juggles searching, math analysis, drafting, and strict QA simultaneously, prompts bloat and quality drops. **Multi-Agent Architectures** divide complex work across focused specialist agents — just like a real engineering or research team!',
    simpleExplanation: 'Instead of asking one intern to research, crunch numbers, write the book, and edit it in one go, hand each step to a specialist: Researcher → Analyst → Writer → Reviewer.',
    whyImportant: 'Core enterprise pattern for deep research systems, automated code review, complex reasoning, and scalable multi-department automation.',
    analogy: 'A newspaper newsroom: reporter gathers facts, data journalist checks charts, writer crafts the story, and editor fact-checks before publishing.',
    realWorldApplications: ['Automated market & competitor research reports.', 'Multi-agent software engineering (architect → coder → tester → reviewer).', 'Enterprise compliance document audits.'],
    conceptualSteps: [
      { title: 'Research Agent', detail: 'Collects grounded facts from web search, APIs, and vector databases.' },
      { title: 'Analysis Agent', detail: 'Processes raw data, computes trends, and detects contradictions.' },
      { title: 'Writing Agent', detail: 'Synthesizes findings into clear, audience-tailored prose.' },
      { title: 'Review Agent', detail: 'Checks accuracy, policy rules, tone, and completeness before delivery.' },
    ],
    mathIntuition: 'Sequential multi-agent pipelines trade additive latency Σ Lᵢ for higher per-stage precision and clean separation of context windows.',
    workedExamples: [{ title: '4-Stage Report Pipeline', problem: 'Produce an executive AI briefing.', steps: ['Research Agent pulls 12 citations.', 'Analysis Agent extracts 3 top cost drivers.', 'Writing Agent drafts a 1-page memo.', 'Review Agent flags 1 unsupported claim and requests revision.'], result: 'Accurate, concise, verified deliverable.' }],
    codeExample: {
      title: '4-Agent Sequential Team Pipeline',
      filename: 'multi_agent_pipeline.py',
      code: `def research_agent(topic: str) -> dict:
    return {"topic": topic, "facts": ["RAG cuts hallucinations", "APIs enable actions"]}

def analysis_agent(data: dict) -> dict:
    return {"topic": data["topic"], "insights": f"{len(data['facts'])} verified pillars found"}

def writing_agent(analysis: dict) -> str:
    return f"Briefing on {analysis['topic']}: {analysis['insights']}."

def review_agent(draft: str) -> dict:
    approved = "Briefing" in draft and len(draft) > 20
    return {"approved": approved, "final": draft}

state = research_agent("Modern AI Architecture")
state = analysis_agent(state)
draft = writing_agent(state)
review = review_agent(draft)
print("Pipeline result:", review)`,
      lineByLine: [
        { line: 'research_agent -> analysis_agent', explanation: 'Structured dicts keep handoffs clean between specialists.' },
        { line: 'review_agent(draft)', explanation: 'Dedicated QA gate catches flaws before output reaches users.' },
      ],
      expectedOutput: `Pipeline result: {'approved': True, 'final': 'Briefing on Modern AI Architecture: 2 verified pillars found.'}`,
      outputExplanation: 'Each specialist owns one narrow responsibility, making testing, prompting, and model sizing easy to tune per stage.',
    },
    diagram: { kind: 'multi-agent', title: 'Multi-Agent Specialist Pipeline', caption: 'Research Agent → Analysis Agent → Writing Agent → Review Agent (from Architecture of Modern AI Systems).' },
    advantages: ['Cleaner focused prompts and smaller per-agent context windows.', 'Mix cheaper fast models for routing with stronger models for reasoning/review.'],
    disadvantages: ['Higher end-to-end latency and token usage if over-fragmented.', 'State drift if handoff schemas are sloppy.'],
    whenToUse: ['Complex research, multi-tool pipelines, independent QA verification loops.'],
    whenNotToUse: ['Simple Q&A or single-step summaries — a single LLM call is far faster and cheaper!'],
    comparisons: [{ concept: 'Single Agent vs Multi-Agent', thisTopic: 'Specialized roles, separate contexts, dedicated QA.', relatedTopic: 'One prompt doing everything.', whenToPrefer: 'Scale to multi-agent only after a single focused agent hits clear quality limits.' }],
    commonMistakes: [{ mistake: 'Splitting trivial tasks across 6 agents unnecessarily', fix: 'Measure accuracy/latency gain vs one well-prompted workflow.' }],
    bestPractices: ['Pass strict typed JSON schemas between agents.', 'Cap revision loops between Writer and Reviewer (e.g., max 2 rounds).'],
    exercises: [
      { title: 'Add Citation Check', prompt: 'Make `review_agent` reject drafts missing the word `"verified"`.', hint: 'Check `"verified" in draft`.', solutionExplanation: 'Concrete automated QA gate.' },
      { title: 'Add Model Tiering', prompt: 'Assign `"fast-model"` to research and `"reasoning-model"` to review inside log prints.', hint: 'Print metadata per stage.', solutionExplanation: 'Real cost optimization pattern.' },
      { title: 'Parallelize Researchers', prompt: 'Explain how two Research Agents (Docs + API) cut total latency when run concurrently.', hint: 'Total wait = max(t1, t2) instead of t1 + t2.', solutionExplanation: 'Fan-out/fan-in speeds up multi-agent systems.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Name the 4 example agents from the PDF.', hint: 'R, A, W, R.', answer: 'Research Agent, Analysis Agent, Writing Agent, Review Agent.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why use strict JSON handoffs instead of raw prose between agents?', hint: 'Reliability & parsing.', answer: 'Typed fields prevent downstream agents from losing facts or hallucinating missing keys.' }] },
      { level: 'Advanced', tasks: [{ question: 'Compare Supervisor orchestration vs Peer-to-Peer agent handoffs.', hint: 'Central router vs decentralized graph.', answer: 'Supervisor gives central observability and retry control; peer-to-peer reduces hops but is harder to trace and bound.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The final quality-checking specialist in a 4-agent team is the _____ Agent.', answer: 'Review', hint: 'Validates output quality.' },
      { sentence: 'Running independent Research Agents concurrently lowers total _____ (time).', answer: 'latency', hint: 'Response speed.' },
    ],
    mcqs: [
      { question: 'What is the main benefit of Multi-Agent systems?', options: ['Specialization and isolated context per role', 'Zero API cost', 'Replaces databases', 'Eliminates security needs'], correctIndex: 0, explanation: 'Each agent focuses on one clean objective.' },
      { question: 'Which agent catches unsupported claims before users see them?', options: ['Research Agent', 'Review Agent', 'CSS Agent', 'Storage Agent'], correctIndex: 1, explanation: 'Dedicated QA validation stage.' },
      { question: 'When is a single LLM call better than 4 agents?', options: ['Simple summarization tasks', 'Multi-department deep research', 'Strict independent auditing', 'Parallel API fan-out'], correctIndex: 0, explanation: 'Avoid unnecessary latency & cost.' },
      { question: 'How do you keep multi-agent handoffs reliable?', options: ['Typed JSON schemas', 'Random emojis', 'Dropping keys', 'Unbounded loops'], correctIndex: 0, explanation: 'Predictable contracts between stages.' },
      { question: 'Why mix model sizes across agents?', options: ['Balances cost, speed, and reasoning quality', 'Looks cool', 'Forces longer prompts', 'Disables logging'], correctIndex: 0, explanation: 'Fast cheap models route/extract; frontier models reason/review.' },
    ],
    interviewQuestions: [
      { question: 'How do you prevent infinite debate between Writing and Review agents?', answer: 'Set a hard `max_revisions` cap (e.g., 2 loops), score against explicit criteria, and escalate to a human or return the highest-scoring draft if unresolved.', tip: 'Production reliability essential.' },
      { question: 'How do you optimize cost in a multi-agent workflow?', answer: 'Use model tiering (small models for classification/extraction), parallelize independent fan-outs, cache shared retrievals, and pass concise structured summaries instead of full raw logs.', tip: 'Hits latency AND unit economics.' },
      { question: 'When does multi-agent beat a single agent?', answer: 'When sub-tasks need disjoint tool permissions, distinct system instructions, independent verification, or parallel execution across huge inputs.', tip: 'Strong architectural clarity.' },
    ],
    summary: ['Multi-agent teams split work across Research, Analysis, Writing & Review.', 'Use typed JSON handoffs, revision caps, and model tiering.', 'Only add extra agents when a single agent clearly hits quality limits.'],
  }),
};
