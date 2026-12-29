import type { LessonContent } from '../../types/curriculum';
import { defineLesson } from './lessonHelpers';

export const MCP_CORE_LESSONS: Record<string, LessonContent> = {
  'mcp/mcp-communication-jsonrpc': defineLesson({
    slug: 'mcp-communication-jsonrpc',
    moduleSlug: 'mcp',
    sectionNumber: 110,
    sectionSlug: 'mcp-fundamentals-architecture',
    title: 'Communication Between MCP Components',
    subtitle: 'Trace exact JSON-RPC 2.0 requests, responses, tool calls, and notifications between Clients and Servers.',
    difficulty: 'Intermediate',
    readTimeMinutes: 9,
    keywords: ['JSON-RPC', 'MCP', 'requests', 'responses', 'notifications', 'protocol'],
    objectives: [
      'Read and construct valid JSON-RPC 2.0 `tools/list` and `tools/call` messages.',
      'Explain the role of matching message `id` fields and one-way notifications.',
      'Simulate a working MCP Client ↔ Server message loop in pure Python.',
    ],
    introduction: 'Every MCP conversation — whether local over `stdio` or remote over Streamable HTTP — speaks the exact same lightweight language: **JSON-RPC 2.0**. Because messages are plain JSON, debugging is crystal clear and every programming language can implement it.',
    simpleExplanation: 'A Request is a numbered envelope (`"id": 1`, `"method": "tools/call"`). The Server sends back a Reply with the exact same number (`"id": 1`, `"result": ...`). A Notification has no `"id"` because no reply is expected.',
    whyImportant: 'Knowing the wire format lets you debug broken Claude Desktop/Cursor configs, read MCP Inspector logs instantly, and build resilient custom servers.',
    analogy: 'Ticket numbers at a deli counter: your receipt says `#42` ("order turkey sandwich"); when ready, the kitchen calls `#42` with your sandwich.',
    realWorldApplications: ['Debugging tool schema mismatches in MCP Inspector.', 'Correlating concurrent async tool calls over one HTTP stream.', 'Building lightweight Python/TypeScript MCP gateways.'],
    conceptualSteps: [
      { title: 'Initialize Handshake', detail: 'Client sends `initialize` declaring protocol version & capabilities; Server replies with supported primitives.' },
      { title: 'Discover Tools (`tools/list`)', detail: 'Client asks for available tool names, descriptions, and JSON input schemas.' },
      { title: 'Invoke Action (`tools/call`)', detail: 'Client sends `name` + validated `arguments` with a unique `id`.' },
      { title: 'Return Result or Error', detail: 'Server replies with structured `content` or standard JSON-RPC error object (`code`, `message`).' },
    ],
    mathIntuition: 'Protocol-level contract — focus on schema correctness, correlation IDs, and deterministic error envelopes.',
    workedExamples: [{ title: 'tools/call Wire Exchange', problem: 'Client invokes `add(a=12, b=30)`.', steps: ['Request: `{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"add","arguments":{"a":12,"b":30}}}`', 'Response: `{"jsonrpc":"2.0","id":7,"result":{"content":[{"type":"text","text":"42"}]}}`'], result: 'Exact ID match guarantees reliable async correlation.' }],
    codeExample: {
      title: 'Mini JSON-RPC 2.0 MCP Server Simulator',
      filename: 'mcp_jsonrpc_sim.py',
      code: `import json

def mcp_server(raw_request: str) -> str:
    req = json.loads(raw_request)
    req_id = req.get("id")
    method = req.get("method")
    params = req.get("params", {})

    if method == "tools/list":
        res = {"tools": [{"name": "add", "description": "Add two numbers."}]}
        return json.dumps({"jsonrpc": "2.0", "id": req_id, "result": res})

    if method == "tools/call":
        name = params.get("name")
        args = params.get("arguments", {})
        if name == "add":
            total = args["a"] + args["b"]
            return json.dumps({
                "jsonrpc": "2.0", "id": req_id,
                "result": {"content": [{"type": "text", "text": str(total)}]}
            })
        return json.dumps({"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": "Tool not found"}})

    return json.dumps({"jsonrpc": "2.0", "id": req_id, "error": {"code": -32601, "message": "Method not found"}})

print(mcp_server('{"jsonrpc":"2.0","id":1,"method":"tools/list"}'))
print(mcp_server('{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"add","arguments":{"a":12,"b":30}}}'))
print(mcp_server('{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"drop_db","arguments":{}}}'))`,
      lineByLine: [
        { line: 'req_id = req.get("id")', explanation: 'Echoed back identically so the client matches responses to requests.' },
        { line: 'if method == "tools/list":', explanation: 'Dynamic capability discovery — hosts learn tools automatically.' },
        { line: '"error": {"code": -32601, ...}', explanation: 'Standard JSON-RPC error code for missing method/tool.' },
      ],
      expectedOutput: `{"jsonrpc": "2.0", "id": 1, "result": {"tools": [{"name": "add", "description": "Add two numbers."}]}}
{"jsonrpc": "2.0", "id": 2, "result": {"content": [{"type": "text", "text": "42"}]}}
{"jsonrpc": "2.0", "id": 3, "error": {"code": -32601, "message": "Tool not found"}}`,
      outputExplanation: 'Cleanly simulates discovery, execution, and safe rejection of an unknown tool.',
    },
    diagram: { kind: 'mcp-architecture', title: 'MCP JSON-RPC 2.0 Architecture', caption: 'MCP Host & Client exchange numbered JSON-RPC 2.0 messages with MCP Servers over stdio or Streamable HTTP.' },
    advantages: ['Language-agnostic, human-readable, tiny overhead, easy to test and replay.'],
    disadvantages: ['Over `stdio`, ANY accidental `print()` debug line written to stdout corrupts the JSON-RPC stream!'],
    whenToUse: ['Building, debugging, or inspecting any MCP Client ↔ Server integration.'],
    whenNotToUse: ['Never print non-JSON debug text to `stdout` in a `stdio` MCP server — always log to `stderr`!'],
    comparisons: [{ concept: 'Request vs Notification', thisTopic: 'Includes `"id"` and expects a reply.', relatedTopic: 'Omits `"id"` (one-way event like `notifications/initialized`).', whenToPrefer: 'Use notifications only for fire-and-forget updates.' }],
    commonMistakes: [{ mistake: 'Writing `print("Server started")` inside a `stdio` MCP server', fix: 'Log strictly to `stderr` (or a file logger) so stdout carries pure JSON-RPC only.' }],
    bestPractices: ['Validate every incoming argument schema strictly before running handlers.', 'Return actionable error strings for `-32602` invalid params.'],
    exercises: [
      { title: 'Add a Multiply Tool', prompt: 'Extend `mcp_server` with `"multiply"` and test with `id=4`.', hint: 'Mirror the `"add"` branch.', solutionExplanation: 'Adds another discoverable JSON-RPC tool cleanly.' },
      { title: 'Test Invalid Method', prompt: 'Call `"method": "resources/unknown"` and verify error `-32601`.', hint: 'Already caught by final fallback.', solutionExplanation: 'Graceful protocol errors keep clients stable.' },
      { title: 'Spot the Stdout Bug', prompt: 'Explain what breaks if you put `print("debug")` before `return` in a stdio server.', hint: 'JSON parser crash.', solutionExplanation: 'Client expects valid JSON per line and fails to parse `"debug"`.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What field links a JSON-RPC Response back to its Request?', hint: 'Numbered ticket.', answer: 'The `id` field.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Where should logs go inside a local `stdio` MCP server?', hint: 'Not stdout!', answer: 'Write all logs to `sys.stderr` or a dedicated log file.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain the meaning of JSON-RPC error codes `-32700`, `-32601`, and `-32602`.', hint: 'Parse, Method, Params.', answer: '−32700 Parse error, −32601 Method not found, −32602 Invalid params.' }] },
    ],
    fillInBlanks: [
      { sentence: 'MCP exchanges structured messages formatted in JSON-RPC _____.', answer: '2.0', hint: 'Version number.' },
      { sentence: 'In a stdio MCP server, always route debug logs to _____ instead of stdout.', answer: 'stderr', hint: 'Standard error stream.' },
    ],
    mcqs: [
      { question: 'Which JSON-RPC message expects NO response?', options: ['Request', 'Notification (no id)', 'Tool call', 'Handshake'], correctIndex: 1, explanation: 'Notifications omit `id`.' },
      { question: 'What happens if a stdio MCP server writes `print("hi")` to stdout?', options: ['Ignored', 'Corrupts the JSON-RPC stream', 'Speeds up LLM', 'Encrypts output'], correctIndex: 1, explanation: 'Stdout is reserved solely for protocol JSON.' },
      { question: 'Which method discovers available tools?', options: ['tools/list', 'tools/drop', 'sql/select', 'http/get'], correctIndex: 0, explanation: 'Standard MCP discovery method.' },
      { question: 'Standard JSON-RPC error code for Method Not Found:', options: ['404', '-32601', '500', '-1'], correctIndex: 1, explanation: 'Defined by the JSON-RPC 2.0 specification.' },
      { question: 'Which field lets async clients match replies accurately?', options: ['font', 'id', 'color', 'port'], correctIndex: 1, explanation: 'Echoed correlation ID.' },
    ],
    interviewQuestions: [
      { question: 'Most common bug beginners hit writing a Python stdio MCP server?', answer: 'Calling `print()` for debugging, which pollutes stdout and breaks JSON-RPC framing! Always configure Python `logging` to write strictly to `sys.stderr` or a log file.', tip: 'Instant credibility signal!' },
      { question: 'Why did MCP pick JSON-RPC 2.0 over custom binary RPC?', answer: 'Universal language support, zero code-gen friction, effortless inspection in tools like MCP Inspector, and simple compatibility with both stdio pipes and HTTP streams.', tip: 'Clear engineering trade-off.' },
      { question: 'How does capability negotiation keep MCP backwards compatible?', answer: 'During `initialize`, client and server exchange supported protocol versions and optional feature flags so newer hosts degrade gracefully with older servers.', tip: 'Strong protocol design point.' },
    ],
    summary: ['MCP speaks JSON-RPC 2.0 over stdio or Streamable HTTP.', 'Requests match responses via `id`; notifications omit `id`.', 'NEVER print debug logs to stdout in a stdio server — use `stderr`!'],
  }),

  'mcp/mcp-fastmcp-quickstart': defineLesson({
    slug: 'mcp-fastmcp-quickstart',
    moduleSlug: 'mcp',
    sectionNumber: 113,
    sectionSlug: 'mcp-servers-python-langchain',
    title: 'Building Python Servers with FastMCP',
    subtitle: 'Create typed `@mcp.tool()`, `@mcp.resource()`, and `@mcp.prompt()` servers in under 30 lines of Python.',
    difficulty: 'Intermediate',
    readTimeMinutes: 14,
    keywords: ['FastMCP', 'Python SDK', 'tools', 'resources', 'prompts', 'decorators'],
    objectives: ['Author clean typed MCP tools using Python decorators and docstrings.', 'Expose read-only context via Resource URIs.', 'Run and inspect a local FastMCP server using MCP Inspector.'],
    introduction: '**FastMCP** removes boilerplate so Python developers build production MCP servers almost as easily as FastAPI routes! Python type hints generate exact JSON Schemas automatically, and docstrings guide the LLM on *when* to call each tool.',
    simpleExplanation: 'Write a normal typed Python function with a clear docstring, put `@mcp.tool()` right above it, and FastMCP automatically publishes it to Claude Desktop, Cursor, or LangGraph!',
    whyImportant: 'The fastest path from a Python script or SQLite database to a reusable tool server across every AI client.',
    analogy: 'FastMCP is to MCP servers what FastAPI is to REST APIs — minimal decorators, automatic schemas, instant docs.',
    realWorldApplications: ['Internal SQLite/Postgres read-only analytics server.', 'Team engineering docs & runbook search server.', 'Custom CI/CD build status MCP tool.'],
    conceptualSteps: [
      { title: 'Install `mcp` / `fastmcp`', detail: 'Use `uv add mcp` or `pip install mcp` inside your virtual environment.' },
      { title: 'Decorate functions', detail: 'Add `@mcp.tool()`, `@mcp.resource("docs://...")`, or `@mcp.prompt()`.' },
      { title: 'Test in MCP Inspector', detail: 'Verify schemas, edge cases, and error handling before attaching to Claude Desktop or LangGraph.' },
    ],
    mathIntuition: 'Type-directed schema generation turns Python annotations (`city: str, days: int = 3`) directly into strict JSON Schema contracts.',
    workedExamples: [{ title: 'Auto-Generated Tool Schema', problem: 'Decorate `def convert_currency(amount: float, to: str) -> str:`.', steps: ['FastMCP inspects `amount` (`number`) and `to` (`string`).', 'Reads docstring as LLM tool description.', 'Validates inputs automatically before running body.'], result: 'Zero hand-written JSON Schema boilerplate!' }],
    codeExample: {
      title: 'FastMCP Server — Tools, Resource & Prompt',
      filename: 'academy_mcp_server.py',
      requiresExternalPackages: true,
      externalPackagesNote: 'Requires the `mcp` package (`pip install "mcp[cli]"` or `uv add "mcp[cli]"`). Download and run locally with `mcp dev academy_mcp_server.py` (opens MCP Inspector!).',
      code: `from mcp.server.fastmcp import FastMCP

mcp = FastMCP("ai-academy-helper")

@mcp.tool()
def estimate_epochs_steps(num_samples: int, batch_size: int) -> int:
    """Return total training steps per epoch using exact ceiling division."""
    if num_samples < 0 or batch_size <= 0:
        raise ValueError("num_samples must be >= 0 and batch_size > 0")
    return (num_samples + batch_size - 1) // batch_size

@mcp.resource("academy://formulas/sigmoid")
def sigmoid_reference() -> str:
    """Read-only reference formula for binary probability mapping."""
    return "sigma(z) = 1 / (1 + exp(-z)); max derivative = 0.25 at z = 0."

@mcp.prompt()
def explain_concept_prompt(topic: str) -> str:
    """Reusable beginner-friendly tutoring prompt template."""
    return f"Explain {topic} in simple English with one analogy and one Python example."

if __name__ == "__main__":
    mcp.run(transport="stdio")`,
      lineByLine: [
        { line: 'mcp = FastMCP("ai-academy-helper")', explanation: 'Creates a named MCP server ready for tools, resources, and prompts.' },
        { line: '@mcp.tool()', explanation: 'Generates JSON Schema from type hints + docstring automatically.' },
        { line: '@mcp.resource("academy://...")', explanation: 'Exposes passive read-only context addressable by URI.' },
        { line: 'mcp.run(transport="stdio")', explanation: 'Starts JSON-RPC loop compatible with Claude Desktop, Cursor, and LangChain.' },
      ],
      expectedOutput: `Starting MCP inspector...
Tools registered: ['estimate_epochs_steps']
Resources registered: ['academy://formulas/sigmoid']
Prompts registered: ['explain_concept_prompt']`,
      outputExplanation: 'Test interactively inside MCP Inspector before adding this server to Claude Desktop or `MultiServerMCPClient`.',
    },
    diagram: { kind: 'mcp-architecture', title: 'FastMCP Server Surface', caption: 'Python type hints + docstrings → FastMCP auto-schema → Tools, Resources & Prompts over stdio or HTTP.' },
    advantages: ['Tiny readable code with automatic schema validation and Inspector support.'],
    disadvantages: ['Still requires thoughtful input validation, auth, and concise outputs for production HTTP deployments.'],
    whenToUse: ['Whenever exposing Python capabilities, DBs, or APIs to MCP clients.'],
    whenNotToUse: ['Avoid exposing raw arbitrary SQL write queries or shell execution without strict guards.'],
    comparisons: [{ concept: 'FastMCP vs Raw JSON-RPC', thisTopic: 'Decorators + automatic typing & validation.', relatedTopic: 'Manual envelope parsing & schema maintenance.', whenToPrefer: 'Always start with FastMCP in Python.' }],
    commonMistakes: [{ mistake: 'Writing vague docstrings like `"Does math."`', fix: 'LLMs pick tools using docstrings — state inputs, units, and when to call it clearly.' }],
    bestPractices: ['Write explicit unit tests for every tool function directly.', 'Test locally with `mcp dev` Inspector before wiring into agents.'],
    exercises: [
      { title: 'Add a Resource', prompt: 'Add `@mcp.resource("academy://formulas/cosine")` returning the cosine similarity formula.', hint: 'Follow `sigmoid_reference`.', solutionExplanation: 'Exposes instant grounded math references.' },
      { title: 'Validate Inputs', prompt: 'Verify `estimate_epochs_steps(100, 0)` raises a helpful `ValueError`.', hint: 'Test directly with Python.', solutionExplanation: 'Loud clear errors prevent silent bugs.' },
      { title: 'Switch to HTTP', prompt: 'Note the one parameter change to serve remotely over Streamable HTTP.', hint: '`transport="streamable-http"`.', solutionExplanation: 'Supports shared cloud deployments with auth.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'List the 3 FastMCP decorators demonstrated above.', hint: 'T, R, P.', answer: '`@mcp.tool()`, `@mcp.resource()`, `@mcp.prompt()`.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why are Python type hints mandatory for great FastMCP tools?', hint: 'JSON Schema.', answer: 'FastMCP converts type hints directly into validated JSON Schemas used by every connected LLM.' }] },
      { level: 'Advanced', tasks: [{ question: 'Outline how to run this FastMCP server inside Docker for remote teams.', hint: 'Streamable HTTP + OAuth + healthcheck.', answer: 'Switch to HTTP transport, bind `0.0.0.0`, add auth middleware & rate limiting, containerize with slim Dockerfile, and add `/health` checks.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Use `@mcp._____` to expose a callable action to an AI host.', answer: 'tool', hint: 'Starts with t.' },
      { sentence: 'Use `@mcp._____` to expose read-only URI context.', answer: 'resource', hint: 'Starts with r.' },
    ],
    mcqs: [
      { question: 'How does FastMCP generate tool JSON Schemas?', options: ['Random guessing', 'From Python type hints and docstrings', 'HTML tags', 'CSV files'], correctIndex: 1, explanation: 'Automatic schema reflection just like FastAPI.' },
      { question: 'Which command launches interactive debugging for a FastMCP server?', options: ['mcp dev server.py', 'rm -rf', 'pip freeze', 'git init'], correctIndex: 0, explanation: 'Opens MCP Inspector cleanly.' },
      { question: 'Which decorator fits a reusable tutoring prompt template?', options: ['@mcp.prompt()', '@mcp.tool()', '@mcp.css()', '@mcp.route()'], correctIndex: 0, explanation: 'Registers reusable Prompt templates.' },
      { question: 'Why must tool docstrings be specific?', options: ['LLMs use them to choose when and how to invoke the tool', 'Saves disk', 'Fixes syntax', 'Replaces auth'], correctIndex: 0, explanation: 'Descriptions directly steer tool selection accuracy.' },
      { question: 'Best transport for a local Claude Desktop tool?', options: ['stdio', 'FTP', 'SMTP', 'Telnet'], correctIndex: 0, explanation: 'Secure local subprocess framing.' },
    ],
    interviewQuestions: [
      { question: 'How do you keep a FastMCP tool safe when backed by SQLite or Postgres?', answer: 'Open connections read-only when possible, use parameterized queries, enforce row limits, strip sensitive columns, and scope credentials per user rather than admin.', tip: 'Comprehensive DB safety checklist.' },
      { question: 'Tool vs Resource — when do you choose which?', answer: 'Use Resources for passive, cacheable read-only data addressable by URI; use Tools for parameterized computations, searches, or actions with side effects.', tip: 'Clean protocol semantics.' },
      { question: 'How do you version MCP tools safely without breaking clients?', answer: 'Keep parameter additions optional with defaults, avoid renaming required fields abruptly, and expose versioned tool names or major server endpoints when making breaking changes.', tip: 'Applies classic API hygiene to AI.' },
    ],
    summary: ['FastMCP turns typed Python functions into MCP servers cleanly.', 'Use Tools (actions), Resources (read-only URIs), and Prompts (templates).', 'Always verify locally with MCP Inspector before production rollout.'],
  }),
};
