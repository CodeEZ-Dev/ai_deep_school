import type { LessonContent } from '../../types/curriculum';
import { defineLesson } from './lessonHelpers';

export const AGENTIC_CORE_LESSONS: Record<string, LessonContent> = {
  'agentic-ai/langgraph-intro': defineLesson({
    slug: 'langgraph-intro',
    moduleSlug: 'agentic-ai',
    sectionNumber: 96,
    sectionSlug: 'getting-started-langgraph',
    title: 'Introduction to LangGraph',
    subtitle: 'Build reliable, stateful, cyclic AI workflows using nodes, edges, routers, and checkpoints.',
    difficulty: 'Intermediate',
    readTimeMinutes: 20,
    keywords: ['LangGraph', 'StateGraph', 'nodes', 'edges', 'cycles', 'checkpoints'],
    objectives: [
      'Explain why linear LCEL chains struggle with loops, retries, and human approvals.',
      'Model an AI workflow cleanly as a shared State dictionary, pure Node functions, and conditional Edges.',
      'Run a pure-Python StateGraph simulator demonstrating cyclic retry/routing directly in the browser.',
    ],
    introduction:
      'Simple chains run strictly one way: `A → B → C`. Real AI agents need **cycles** (try → evaluate → revise), **conditional branching** (answer directly vs search web vs call SQL), **persistent memory**, and **safe pauses for human approval**. **LangGraph** models all of these cleanly as a typed, inspectable state graph!',
    simpleExplanation:
      'Think of LangGraph like a subway map where every station is a Python function (**Node**), every track is a transition (**Edge**), and a shared clipboard (**State**) rides along getting updated at each station.',
    whyImportant:
      'LangGraph is one of the primary frameworks powering production Agentic RAG, Corrective/Adaptive RAG, multi-agent systems, and human-in-the-loop workflows.',
    analogy: 'An assembly line with a quality-check loop: if the inspector rejects a part, a curved return belt sends it right back to the repair station instead of shipping it broken.',
    realWorldApplications: ['Self-correcting Agentic/CRAG/Adaptive RAG.', 'Customer support graphs with HITL refund approvals.', 'Multi-step news summarizers & blog generators with translation routes.'],
    conceptualSteps: [
      { title: 'Define State schema', detail: 'Use `TypedDict`, `@dataclass`, or Pydantic to hold messages, drafts, retry counts, and flags.' },
      { title: 'Write Node functions', detail: 'Each node reads `state` and returns only the partial dictionary updates to merge.' },
      { title: 'Connect Edges & Routers', detail: 'Wire normal edges and `add_conditional_edges` for loops, tool calls, or branching.' },
      { title: 'Compile & persist', detail: 'Call `.compile(checkpointer=...)` to unlock streaming, memory, Studio debugging, and HITL pauses.' },
    ],
    mathIntuition: 'LangGraph executes a directed graph `G = (V, E)` over a shared state space `S`. Unlike DAG-only pipelines, `G` permits controlled cycles bounded by explicit `recursion_limit`.',
    workedExamples: [{ title: 'Draft → Check → Revise Cycle', problem: 'Trace a 2-step quality loop.', steps: ['Node `draft` produces v1 (short).', 'Router checks length < 30 → loops to `revise`.', 'Node `revise` expands v2 → Router routes to `END`.'], result: 'Clean deterministic cyclic control!' }],
    codeExample: {
      title: 'Minimal StateGraph Engine in Pure Python',
      filename: 'mini_stategraph.py',
      code: `# Pure-Python StateGraph illustrating LangGraph's exact execution model
def draft_node(state: dict) -> dict:
    return {"draft": "AI agents plan.", "steps": state["steps"] + 1}

def revise_node(state: dict) -> dict:
    return {
        "draft": state["draft"] + " They use tools, check results, and iterate safely.",
        "steps": state["steps"] + 1,
    }

def quality_router(state: dict) -> str:
    if len(state["draft"]) >= 45 or state["steps"] >= 3:
        return "END"
    return "revise"

nodes = {"draft": draft_node, "revise": revise_node}
state = {"draft": "", "steps": 0}
current = "draft"

while current != "END":
    updates = nodes[current](state)
    state.update(updates)
    print(f"[Node: {current:>6}] step={state['steps']} | draft='{state['draft']}'")
    current = quality_router(state)

print("\\nFinal state:", state)`,
      lineByLine: [
        { line: 'def draft_node(state) -> dict:', explanation: 'Nodes return partial state updates rather than mutating globals unpredictably.' },
        { line: 'def quality_router(state) -> str:', explanation: 'Conditional edge inspects state and chooses the next node or END.' },
        { line: 'if ... or state["steps"] >= 3:', explanation: 'Acts like LangGraph’s `recursion_limit` preventing infinite loops.' },
      ],
      expectedOutput: `[Node:  draft] step=1 | draft='AI agents plan.'
[Node: revise] step=2 | draft='AI agents plan. They use tools, check results, and iterate safely.'

Final state: {'draft': 'AI agents plan. They use tools, check results, and iterate safely.', 'steps': 2}`,
      outputExplanation: 'The router loops once from `draft` to `revise`, then exits cleanly to `END` once quality criteria are met.',
    },
    diagram: { kind: 'langgraph-flow', title: 'LangGraph Stateful Cyclic Execution', caption: 'START → Agent Node → Conditional Router → ToolNode (loop back) or END — with checkpointer memory.' },
    advantages: ['Explicit inspectable control flow with cycles and branches.', 'Built-in checkpointing, time-travel replay, streaming, and HITL interrupts.'],
    disadvantages: ['More upfront boilerplate than a 2-line LCEL chain for trivial single prompts.'],
    whenToUse: ['Loops, multi-tool agents, branching RAG, multi-agent coordination, and HITL pauses.'],
    whenNotToUse: ['Single prompt → LLM → string call (just use plain API or LCEL).'],
    comparisons: [{ concept: 'LCEL Chain vs LangGraph', thisTopic: 'Supports cycles, shared state, checkpoints, and pauses.', relatedTopic: 'Strict one-way DAG pipelines.', whenToPrefer: 'LCEL for linear steps; LangGraph for stateful agentic workflows.' }],
    commonMistakes: [{ mistake: 'Overwriting a message list instead of appending with a reducer', fix: 'Use `Annotated[list, add_messages]` so history accumulates cleanly.' }],
    bestPractices: ['Always set explicit `recursion_limit` caps.', 'Keep nodes small, single-purpose, and unit-testable with plain dict inputs.'],
    exercises: [
      { title: 'Add a Third Word Check', prompt: 'Require `len(state["draft"]) >= 80` and observe how the `steps >= 3` cap stops infinite looping.', hint: 'Watch the printed steps.', solutionExplanation: 'Proves why bounded recursion limits protect production API budgets!' },
      { title: 'Add a Logging Reducer', prompt: 'Keep a `trace: list[str]` recording every visited node name.', hint: 'Append `current` each iteration.', solutionExplanation: 'Mirrors LangGraph Studio execution traces.' },
      { title: 'Add a Human Approval Gate', prompt: 'Pause before `END` and ask `approved = True/False` flag in state.', hint: 'Branch to `"human_review"` node.', solutionExplanation: 'Exact conceptual core of HITL workflows.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Define Node, Edge, and State in one sentence each.', hint: 'Subway map analogy.', answer: 'State = shared data clipboard; Node = function updating state; Edge = transition path (normal or conditional).' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why does `add_messages` matter for LangGraph chatbots?', hint: 'Default dict overwrite vs reducer.', answer: 'Without a reducer, returning `{"messages": [ai_msg]}` erases all prior turns! `add_messages` appends cleanly.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain how LangGraph checkpointers enable time-travel debugging and HITL.', hint: 'Snapshot after every super-step.', answer: 'Saving serialized state per node step lets you pause indefinitely for human review, resume by `thread_id`, or fork/replay from an earlier node.' }] },
    ],
    fillInBlanks: [
      { sentence: 'LangGraph builds stateful cyclic graphs using `_____(State)`.', answer: 'StateGraph', hint: 'Two words PascalCase.' },
      { sentence: 'Always bound cyclic loops with a _____ limit to avoid infinite execution.', answer: 'recursion', hint: 'Starts with r.' },
    ],
    mcqs: [
      { question: 'What major capability does LangGraph add over basic LCEL chains?', options: ['CSS styling', 'Controlled cycles, shared state, checkpoints, and HITL pauses', 'Image editing', 'Removes Python'], correctIndex: 1, explanation: 'Chains are acyclic; graphs support stateful loops.' },
      { question: 'What does a LangGraph node function receive and return?', options: ['Raw HTML / void', 'Current state / partial state update dict', 'SQL server / boolean', 'Font / number'], correctIndex: 1, explanation: 'Pure state-transforming functions.' },
      { question: 'Which reducer appends new chat messages instead of overwriting history?', options: ['add_messages', 'drop_all', 'sort_desc', 'clear_state'], correctIndex: 0, explanation: 'Essential for multi-turn LangGraph chatbots.' },
      { question: 'What enables pausing a workflow for human approval and resuming hours later?', options: ['Print statements', 'Checkpointer + thread_id', 'CSS grid', 'Larger font'], correctIndex: 1, explanation: 'Persisted state snapshots survive process restarts.' },
      { question: 'Which tool visually inspects node diffs and replays LangGraph runs?', options: ['LangGraph Studio', 'Paint', 'Excel', 'Notepad'], correctIndex: 0, explanation: 'Integrated debugging UI connected with LangSmith.' },
    ],
    interviewQuestions: [
      { question: 'LangChain vs LangGraph — when do you choose each?', answer: 'Use LangChain components for models, loaders, splitters, and simple LCEL calls; use LangGraph to orchestrate stateful multi-step loops, routing, multi-agent coordination, persistence, and HITL.', tip: 'They complement rather than replace each other.' },
      { question: 'How do you make a LangGraph workflow resilient when an external API fails?', answer: 'Add conditional retry/fallback edges with bounded counters, idempotent tool handlers, clear error fields in state, and persistent checkpoints so crashes resume safely.', tip: 'Highlights real distributed-systems rigor.' },
      { question: 'Why keep node functions pure and return partial dicts?', answer: 'Partial updates avoid race conditions in parallel fan-out branches and make every step independently unit-testable and replayable.', tip: 'Strong software-architecture answer.' },
    ],
    summary: ['LangGraph models AI apps as State + Nodes + Edges + Checkpointers.', 'Controlled cycles unlock self-correction, retries, and ReAct loops.', 'Use LangGraph Studio & LangSmith to trace and replay every step.'],
  }),

  'agentic-ai/ai-agent-vs-agentic-ai': defineLesson({
    slug: 'ai-agent-vs-agentic-ai',
    moduleSlug: 'agentic-ai',
    sectionNumber: 94,
    sectionSlug: 'ai-agents-vs-agentic-ai',
    title: 'What is AI Agent vs Agentic AI?',
    subtitle: 'Understand the clear architectural leap from single tool-using agents to coordinated Agentic AI systems.',
    difficulty: 'Beginner',
    readTimeMinutes: 18,
    keywords: ['AI Agent', 'Agentic AI', 'autonomy', 'multi-agent', 'orchestration'],
    objectives: [
      'Differentiate Generative AI, single AI Agents, and full Agentic AI systems.',
      'Compare autonomy, collaboration, memory scope, and governance across both.',
      'Pick the simplest architecture that solves a business workflow safely.',
    ],
    introduction: 'The terms "AI Agent" and "Agentic AI" are often mixed up in job posts and architecture reviews. Knowing the exact distinction helps you design systems that are neither under-powered nor unnecessarily complex!',
    simpleExplanation: 'An **AI Agent** is one smart worker with a tool (e.g., a bot that fetches weather or answers a ticket). **Agentic AI** is a coordinated *system* of goal-driven agents planning, delegating, checking each other, remembering long-term context, and working autonomously across workflows.',
    whyImportant: 'Prevents over-engineering simple bots while giving you the right vocabulary for enterprise AI architecture interviews.',
    analogy: 'A single solo plumber (AI Agent) vs a complete construction crew coordinated by a site foreman, electrician, plumber, and safety inspector (Agentic AI).',
    realWorldApplications: ['AI Agent: FAQ bot with 1 calendar tool.', 'Agentic AI: Autonomous IT incident triage → log query → root-cause report → PR draft → reviewer approval.'],
    conceptualSteps: [
      { title: 'Generative AI (Reactive)', detail: 'Single prompt → single text/image output. No tools or memory loops.' },
      { title: 'AI Agent (Tool-Assisted)', detail: 'Goal → LLM selects tool → observes result → responds.' },
      { title: 'Agentic AI (System-Level)', detail: 'Decomposes broad goals across specialized sub-agents, persistent memory, feedback evaluators, HITL gates, and guardrails.' },
    ],
    mathIntuition: 'Conceptual architectural comparison — focus on scope of autonomy, state persistence, and coordination topology rather than forced equations.',
    workedExamples: [{ title: 'Travel Booking Comparison', problem: 'Compare how each level handles "Plan & book my Tokyo trip under $2,500."', steps: ['GenAI: prints a generic itinerary.', 'AI Agent: searches live flights via 1 API.', 'Agentic AI: coordinates flight, hotel, weather, budget optimizer, and human approval before checkout.'], result: 'Clear progressive expansion of autonomy and orchestration.' }],
    codeExample: {
      title: 'Comparing Reactive, Agent, and Agentic Flows',
      filename: 'agent_vs_agentic.py',
      code: `tiers = [
    ("Generative AI", "Reactive Q&A", "Low", "None"),
    ("AI Agent", "Single-task tool user", "Medium", "Short-term / 1 loop"),
    ("Agentic AI", "Multi-agent autonomous system", "High (with HITL)", "Long-term + checkpoints"),
]

print(f"{'Tier':<16} | {'Scope':<30} | {'Autonomy':<18} | {'Memory'}")
print("-" * 92)
for t in tiers:
    print(f"{t[0]:<16} | {t[1]:<30} | {t[2]:<18} | {t[3]}")`,
      lineByLine: [{ line: 'tiers = [...]', explanation: 'Side-by-side matrix separating GenAI, AI Agents, and Agentic AI.' }],
      expectedOutput: `Tier             | Scope                          | Autonomy           | Memory
--------------------------------------------------------------------------------------------
Generative AI    | Reactive Q&A                   | Low                | None
AI Agent         | Single-task tool user          | Medium             | Short-term / 1 loop
Agentic AI       | Multi-agent autonomous system  | High (with HITL)   | Long-term + checkpoints`,
      outputExplanation: 'Use the lowest tier that cleanly satisfies your problem — complexity brings latency and governance cost.',
    },
    diagram: { kind: 'multi-agent', title: 'Agentic AI Coordinated Architecture', caption: 'Multiple specialized agents collaborate with shared state, memory, evaluation loops, and safety gates.' },
    advantages: ['Crystal-clear scoping for real projects and system-design interviews.'],
    disadvantages: ['Overusing full Agentic AI on trivial tasks inflates latency, cost, and failure modes.'],
    whenToUse: ['Start with GenAI → upgrade to AI Agent → expand to Agentic AI only when coordination genuinely adds value.'],
    whenNotToUse: ['Never adopt multi-agent Agentic AI purely for buzzword appeal.'],
    comparisons: [{ concept: 'AI Agent vs Agentic AI', thisTopic: 'Single agent performing a narrow tool-assisted loop.', relatedTopic: 'Orchestrated ecosystem of cooperating goal-driven agents.', whenToPrefer: 'Match architecture tier to task ambiguity and risk.' }],
    commonMistakes: [{ mistake: 'Skipping evaluation and HITL gates as autonomy increases', fix: 'Higher autonomy ALWAYS requires stronger observability, guardrails, and approval policies.' }],
    bestPractices: ['Start simple, measure baselines, escalate autonomy incrementally.'],
    exercises: [
      { title: 'Classify 3 Apps', prompt: 'Label: spell-checker, SQL helper with schema lookup, end-to-end automated QA+PR pipeline.', hint: 'Reactive vs Agent vs Agentic.', solutionExplanation: 'Spell-checker = GenAI; SQL helper = AI Agent; QA+PR team = Agentic AI.' },
      { title: 'Add Risk Controls', prompt: 'Name one guardrail needed for every Agentic AI workflow touching payments.', hint: 'Human approval.', solutionExplanation: 'HITL pause + strict spend cap + audit log.' },
      { title: 'Estimate Cost Jump', prompt: 'Why can Agentic AI cost 10× more tokens than a single prompt?', hint: 'Loops + sub-agents + tool results.', solutionExplanation: 'Each reasoning hop re-reads context; mitigate with context compression & model tiering.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Give one everyday analogy explaining Agent vs Agentic AI.', hint: 'Solo worker vs team.', answer: 'One specialist chef making pasta vs a full restaurant brigade coordinated by an executive chef.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why does Agentic AI still need deterministic code?', hint: 'Reliability.', answer: 'Validation, auth, math, DB writes, and routing rules must stay predictable Python code rather than guesses.' }] },
      { level: 'Advanced', tasks: [{ question: 'Draft an interview rubric comparing when to stay single-agent vs go multi-agent.', hint: 'Permissions, context noise, parallelism.', answer: 'Split into multi-agent only when tasks require isolated context windows, distinct tool permissions, parallel fan-out, or independent QA verification.' }] },
    ],
    fillInBlanks: [
      { sentence: 'A single tool-using loop is an _____; a coordinated ecosystem of autonomous specialists is _____.', answer: 'AI Agent / Agentic AI', hint: 'Individual vs system.' },
      { sentence: 'Higher autonomy always requires stronger _____ and human oversight.', answer: 'guardrails', hint: 'Safety rails.' },
    ],
    mcqs: [
      { question: 'Which describes Agentic AI best?', options: ['A static PDF', 'Coordinated goal-driven multi-agent system with planning, memory & feedback', 'Single CSS button', 'Offline compiler'], correctIndex: 1, explanation: 'System-level autonomy & orchestration.' },
      { question: 'Best engineering rule when starting a new AI feature?', options: ['Always build 8 agents first', 'Start with the simplest tier that meets quality goals', 'Skip evals', 'Avoid APIs'], correctIndex: 1, explanation: 'Minimize latency, cost, and debugging overhead.' },
      { question: 'Why does Agentic AI require HITL on high-risk actions?', options: ['Irreversible side effects need human accountability', 'Makes fonts purple', 'Required by HTML', 'Slower CPU'], correctIndex: 0, explanation: 'Safety & governance rule.' },
      { question: 'Which tier has NO tools and NO memory loop?', options: ['Plain reactive GenAI prompt', 'Agentic AI', 'CRAG', 'ReAct Agent'], correctIndex: 0, explanation: 'Single turn text-in, text-out.' },
      { question: 'What is a key hidden cost of Agentic AI?', options: ['Paper ink', 'Token amplification across repeated reasoning steps', 'Monitor weight', 'DNS fees'], correctIndex: 1, explanation: 'Optimize via compression, caching, and model tiering.' },
    ],
    interviewQuestions: [
      { question: 'AI Agent vs Agentic AI — give a sharp 20-second answer.', answer: 'An AI Agent is one autonomous component using tools in a loop. Agentic AI is the broader architectural paradigm where multiple specialized agents plan, remember, collaborate, self-evaluate, and execute complex workflows under guardrails.', tip: 'Follow immediately with one concrete enterprise example.' },
      { question: 'How do you justify NOT using an Agentic architecture to an excited stakeholder?', answer: 'Show baseline accuracy, latency, and cost of a simple workflow first. Explain how probabilistic loops multiply failure rates unless carefully scoped and evaluated.', tip: 'Signals true senior maturity!' },
      { question: 'Which observability metrics matter most for Agentic AI?', answer: 'Task success rate, steps per task, tool error rate, token cost per task, p95 latency, guardrail block rate, and human-escalation frequency.', tip: 'Comprehensive production scorecard.' },
    ],
    summary: ['AI Agent = single tool-using loop; Agentic AI = coordinated autonomous system.', 'Always start with the simplest tier that solves the problem.', 'Pair higher autonomy with stronger evals, guardrails, and HITL gates.'],
  }),

  'agentic-ai/context-engineering-types': defineLesson({
    slug: 'context-engineering-types',
    moduleSlug: 'agentic-ai',
    sectionNumber: 109,
    sectionSlug: 'deep-agents-langchain',
    title: 'Context Engineering and Its Types',
    subtitle: 'Master Write, Select, Compress, and Isolate strategies to stop context rot in long-horizon agents.',
    difficulty: 'Advanced',
    readTimeMinutes: 34,
    keywords: ['context engineering', 'write', 'select', 'compress', 'isolate', 'skills'],
    objectives: [
      'Explain why "just use a bigger context window" causes context rot, latency, and cost spikes.',
      'Apply the 4 pillars: Write, Select, Compress, and Isolate.',
      'Implement simple context trimming & summarization budgets in Python.',
    ],
    introduction: 'Prompt engineering asks "how do I phrase this instruction?" **Context Engineering** asks the much deeper production question: *"Which exact tokens, memories, tool results, and skills deserve to sit inside the model’s working window RIGHT NOW?"*',
    simpleExplanation: 'Think of the LLM context window like a tiny wooden desk. If you dump 200 messy binders onto the desk, you can’t find the one page you need! Context Engineering keeps only the right 3 open pages on the desk and files everything else neatly in cabinets.',
    whyImportant: 'The #1 cause of long-running agent failures is noisy, bloated, contradictory context — not weak reasoning models.',
    analogy: 'A surgeon’s operating tray holds only the exact sterilized instruments needed for the current step, while backups wait neatly off-table.',
    realWorldApplications: ['Coding agents loading project skills on demand (progressive disclosure).', 'Deep research agents delegating noisy web dumps to isolated sub-agents.', 'Long-running support threads compressing old turns into crisp summaries.'],
    conceptualSteps: [
      { title: '1. Write (Externalize)', detail: 'Save scratchpads, plans, notes, and large tool outputs to files/stores instead of keeping them in chat history forever.' },
      { title: '2. Select (Retrieve JIT)', detail: 'Pull only relevant RAG snippets, memories, and Skills dynamically when the current step asks for them.' },
      { title: '3. Compress (Summarize)', detail: 'Compact older conversation turns and verbose JSON tool results while preserving decisions and IDs.' },
      { title: '4. Isolate (Sub-Agents)', detail: 'Run noisy exploration inside a fresh sub-agent context window and return only a crisp final summary!' },
    ],
    mathIntuition: 'Attention cost grows quadratically with sequence length O(n²), and retrieval accuracy often degrades in the middle ("lost in the middle"). Pruning noise improves both speed AND reasoning accuracy.',
    workedExamples: [{ title: 'Cutting 40k Noise Tokens Down to 2k', problem: 'Agent fetches 5 full web pages (8k tokens each) to find 1 pricing fact.', steps: ['Isolate fetch inside a Research Sub-Agent.', 'Sub-Agent extracts exact price + citation (~150 tokens).', 'Main Agent desk stays crisp and fast!'], result: '95%+ reduction in main-context bloat.' }],
    codeExample: {
      title: 'Token-Budgeted Context Compactor',
      filename: 'context_engineering.py',
      code: `messages = [
    {"role": "system", "content": "You are a helpful AI engineer."},
    {"role": "user", "content": "Turn 1: Explain Python lists briefly."},
    {"role": "assistant", "content": "Lists are ordered mutable sequences."},
    {"role": "user", "content": "Turn 2: Now explain tuples vs lists."},
    {"role": "assistant", "content": "Tuples are immutable ordered sequences."},
    {"role": "user", "content": "Turn 3: Give a dict example."},
]

def compact_context(msgs: list[dict], max_recent: int = 2) -> list[dict]:
    system = [m for m in msgs if m["role"] == "system"]
    convo = [m for m in msgs if m["role"] != "system"]
    if len(convo) <= max_recent:
        return msgs
    old, recent = convo[:-max_recent], convo[-max_recent:]
    summary = {"role": "system", "content": f"Summary of {len(old)} earlier turns: " + " | ".join(m["content"][:28] for m in old)}
    return system + [summary] + recent

compacted = compact_context(messages, max_recent=2)
for m in compacted:
    print(f"[{m['role']:>9}] {m['content']}")`,
      lineByLine: [
        { line: 'system = [m for m in msgs ...]', explanation: 'Always preserve core system instructions pinned at the top.' },
        { line: 'old, recent = convo[:-max_recent], convo[-max_recent:]', explanation: 'Keep the newest turns verbatim while compressing older history.' },
      ],
      expectedOutput: `[   system] You are a helpful AI engineer.
[   system] Summary of 3 earlier turns: Turn 1: Explain Python lists | Lists are ordered mutable se | Turn 2: Now explain tuples v
[assistant] Tuples are immutable ordered sequences.
[     user] Turn 3: Give a dict example.`,
      outputExplanation: 'Pins rules, condenses older turns cleanly, and retains active recent context verbatim — preventing runaway context growth.',
    },
    diagram: { kind: 'deep-agents', title: '4 Pillars of Context Engineering', caption: 'Write (notes/files) · Select (RAG/Skills) · Compress (summarize) · Isolate (sub-agents) keep Deep Agents razor-sharp.' },
    advantages: ['Higher reasoning accuracy, lower latency, and dramatically reduced token bills.'],
    disadvantages: ['Over-aggressive compression can drop subtle constraints or IDs if poorly summarized.'],
    whenToUse: ['Any multi-turn chatbot, coding agent, RAG loop, or long-horizon Deep Agent.'],
    whenNotToUse: ['Tiny 1-shot prompts that already fit in a few hundred tokens.'],
    comparisons: [{ concept: 'Prompt Eng vs Context Eng', thisTopic: 'Curates the full dynamic state (docs, memory, tools, summaries) every step.', relatedTopic: 'Crafts the wording of one instruction string.', whenToPrefer: 'Context Engineering becomes essential once agents run multi-step loops.' }],
    commonMistakes: [{ mistake: 'Dumping raw 10k-line logs straight into agent memory', fix: 'Write logs to disk/file and return only grep highlights or concise error summaries.' }],
    bestPractices: ['Always keep exact file paths, IDs, and decisions intact when compressing.', 'Use progressive disclosure (Skills) instead of cramming every SOP into the base system prompt.'],
    exercises: [
      { title: 'Adjust `max_recent`', prompt: 'Change `max_recent=4` and verify only 1 older turn is summarized.', hint: 'Slice index changes.', solutionExplanation: 'Tune window size based on token budget.' },
      { title: 'Isolate Big Tool Output', prompt: 'Describe how writing a 500-row CSV result to disk beats returning all 500 rows in JSON.', hint: 'Write + Select pattern.', solutionExplanation: 'Agent inspects schema + top 5 rows, keeping context spotless.' },
      { title: 'Spot Lost-in-the-Middle', prompt: 'Where should critical rules sit in a very long prompt?', hint: 'Beginning or end.', solutionExplanation: 'Models attend strongest to start and end tokens.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Name the 4 pillars of Context Engineering.', hint: 'W, S, C, I.', answer: 'Write, Select, Compress, Isolate.' }] },
      { level: 'Intermediate', tasks: [{ question: 'How do Skills implement progressive disclosure?', hint: 'Load on demand.', answer: 'Only lightweight names & descriptions sit in context; full detailed skill guides load only when triggered.' }] },
      { level: 'Advanced', tasks: [{ question: 'Compare Sub-Agent isolation vs keeping everything in one main thread for a codebase search.', hint: 'Noise vs summary.', answer: 'A read-only sub-agent reads 30 files inside a disposable window and returns only 5 key file links — keeping the main agent sharp and inexpensive.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The four pillars of context engineering are Write, Select, Compress, and _____.', answer: 'Isolate', hint: 'Sub-agents!' },
      { sentence: 'Loading full skill instructions only when relevant is called progressive _____.', answer: 'disclosure', hint: 'Starts with d.' },
    ],
    mcqs: [
      { question: 'Why can dumping everything into a 1M-token context still hurt accuracy?', options: ['Context rot & lost-in-the-middle distraction', 'Zero cost', 'Better fonts', 'No downsides ever'], correctIndex: 0, explanation: 'Irrelevant noise degrades attention precision and raises latency/cost.' },
      { question: 'Saving scratchpad notes and plans to external files is which pillar?', options: ['Write', 'Delete', 'Ignore', 'Guess'], correctIndex: 0, explanation: 'Externalizing state keeps working memory clean.' },
      { question: 'Spawning a sub-agent to read 30 noisy files and return 1 summary uses which pillar?', options: ['Isolate', 'Hardcode', 'Duplicate', 'Freeze'], correctIndex: 0, explanation: 'Disposable isolated context windows protect the coordinator.' },
      { question: 'Summarizing old chat turns before hitting the token budget is:', options: ['Compress', 'Break', 'Leak', 'Randomize'], correctIndex: 0, explanation: 'Condenses history while retaining key facts.' },
      { question: 'What should NEVER be dropped during summarization?', options: ['Small talk', 'Critical IDs, constraints, and user goals', 'Duplicate blank lines', 'Old stack traces'], correctIndex: 1, explanation: 'Lossy compression must protect exact invariants.' },
    ],
    interviewQuestions: [
      { question: 'How does Context Engineering differ from Prompt Engineering?', answer: 'Prompt Engineering optimizes static wording. Context Engineering designs dynamic pipelines that Write, Select, Compress, and Isolate all runtime information (memories, RAG docs, tool results, skills) at every turn.', tip: 'Define the 4 pillars crisply!' },
      { question: 'When do you spawn a sub-agent vs keep work in the main loop?', answer: 'Spawn a sub-agent when an intermediate step produces bulky noisy output (web/codebase search) or runs independently in parallel — keep tightly coupled edits in the main context.', tip: 'Clean practical heuristic.' },
      { question: 'How does Context Engineering interact with prompt caching?', answer: 'Keep stable prefixes (system instructions, static tool schemas) pinned unchanged at the top and append dynamic turn context at the end so provider KV/prompt caches hit maximally!', tip: 'Elite production LLM optimization insight.' },
    ],
    summary: ['Master the 4 pillars: Write, Select, Compress, Isolate.', 'Bigger windows do not replace clean curation — prevent context rot.', 'Pin stable prefixes for cache hits and isolate noisy subtasks in sub-agents.'],
  }),
};
