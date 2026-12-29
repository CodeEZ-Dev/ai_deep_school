import type { ModuleMeta } from '../../types/curriculum';

export const MCP_MODULE: ModuleMeta = {
  slug: 'mcp',
  number: 10,
  title: 'MCP (Model Context Protocol)',
  shortTitle: 'MCP',
  description:
    'Dedicated deep dive into the Model Context Protocol — Hosts, Clients, Servers, JSON-RPC 2.0, stdio & Streamable HTTP transports, Claude Desktop, Cursor IDE, Smithery AI, FastMCP, custom LangChain MCP servers, OAuth security, and production deployment.',
  accentColor: 'sky',
  icon: 'Plug',
  difficultyRange: 'Beginner → Advanced',
  sections: [
    {
      number: 112,
      slug: 'mcp-fundamentals-architecture',
      title: 'MCP Fundamentals & Architecture',
      moduleSlug: 'mcp',
      description: 'Core protocol concepts, components, primitives, and JSON-RPC messaging.',
      subtopics: [
        { slug: 'mcp-introduction', title: 'Introduction to Model Context Protocol', shortDesc: 'Why MCP turns O(N×M) custom AI integrations into O(N+M) universal connectors.', difficulty: 'Beginner', readTimeMinutes: 17, keywords: ['MCP', 'USB-C', 'protocol', 'open standard'], language: 'Conceptual' },
        { slug: 'mcp-core-components', title: 'Important Components of MCP', shortDesc: 'Roles and responsibilities of MCP Hosts, Clients, and Servers.', difficulty: 'Beginner', readTimeMinutes: 7, keywords: ['Host', 'Client', 'Server', 'architecture'], language: 'Conceptual' },
        { slug: 'mcp-primitives-tools-resources-prompts', title: 'Tools, Resources & Prompts Primitives', shortDesc: 'Executable actions (Tools), read-only data (Resources), and templates (Prompts).', difficulty: 'Beginner', readTimeMinutes: 10, keywords: ['Tools', 'Resources', 'Prompts', 'URI'], language: 'Conceptual' },
        { slug: 'mcp-communication-jsonrpc', title: 'Communication Between MCP Components', shortDesc: 'JSON-RPC 2.0 requests, responses, notifications, and message correlation IDs.', difficulty: 'Intermediate', readTimeMinutes: 9, keywords: ['JSON-RPC', 'requests', 'notifications', 'IDs'], language: 'Python' },
      ],
    },
    {
      number: 113,
      slug: 'mcp-transports-lifecycle',
      title: 'MCP Transports & Lifecycle',
      moduleSlug: 'mcp',
      description: 'How MCP clients connect locally via stdio or remotely over HTTP with capability negotiation.',
      subtopics: [
        { slug: 'mcp-stdio-transport', title: 'Local stdio Transport & Subprocesses', shortDesc: 'Running local MCP servers over stdin/stdout without writing logs to stdout.', difficulty: 'Intermediate', readTimeMinutes: 10, keywords: ['stdio', 'stdin', 'stdout', 'stderr'], language: 'Python' },
        { slug: 'mcp-http-sse-transport', title: 'Streamable HTTP Transport', shortDesc: 'Serving shared enterprise MCP servers over HTTP with streaming responses.', difficulty: 'Intermediate', readTimeMinutes: 11, keywords: ['HTTP', 'SSE', 'streaming', 'remote'], language: 'Python' },
        { slug: 'mcp-capability-negotiation', title: 'Initialization & Capability Negotiation', shortDesc: 'Handshake lifecycle, protocol versions, feature flags, and structured error codes.', difficulty: 'Intermediate', readTimeMinutes: 9, keywords: ['initialize', 'capabilities', 'lifecycle'], language: 'Conceptual' },
      ],
    },
    {
      number: 114,
      slug: 'mcp-clients-ides-ecosystem',
      title: 'Clients, IDEs & MCP Ecosystem',
      moduleSlug: 'mcp',
      description: 'Using MCP interactively in Claude Desktop, Cursor IDE, Smithery AI, and Inspector.',
      subtopics: [
        { slug: 'mcp-claude-desktop-demo', title: 'Demo of MCP with Claude Desktop', shortDesc: 'Configuring `claude_desktop_config.json`, restarting safely, and calling local tools.', difficulty: 'Beginner', readTimeMinutes: 20, keywords: ['Claude Desktop', 'JSON config', 'demo'], language: 'YAML/Shell' },
        { slug: 'mcp-cursor-ide-setup', title: 'Cursor IDE Installation & MCP Setup', shortDesc: 'Installing Cursor IDE and attaching project-scoped MCP developer tools.', difficulty: 'Beginner', readTimeMinutes: 6, keywords: ['Cursor', 'IDE', 'developer tools'], language: 'YAML/Shell' },
        { slug: 'mcp-smithery-ai', title: 'Getting Started with Smithery AI', shortDesc: 'Discovering, vetting, installing, and configuring community MCP servers.', difficulty: 'Intermediate', readTimeMinutes: 16, keywords: ['Smithery', 'registry', 'discovery'], language: 'Conceptual' },
        { slug: 'mcp-inspector-testing', title: 'Debugging with MCP Inspector', shortDesc: 'Testing tool schemas, responses, notifications, and errors before shipping.', difficulty: 'Intermediate', readTimeMinutes: 10, keywords: ['MCP Inspector', 'debugging', 'testing'], language: 'YAML/Shell' },
      ],
    },
    {
      number: 115,
      slug: 'mcp-servers-python-langchain',
      title: 'Building MCP Servers & Clients in Python',
      moduleSlug: 'mcp',
      description: 'Authoring custom FastMCP servers and wiring them into LangChain & LangGraph agents.',
      subtopics: [
        { slug: 'mcp-fastmcp-quickstart', title: 'Building Python Servers with FastMCP', shortDesc: 'Creating typed `@mcp.tool()`, `@mcp.resource()`, and `@mcp.prompt()` endpoints.', difficulty: 'Intermediate', readTimeMinutes: 14, keywords: ['FastMCP', 'Python SDK', 'decorators'], language: 'Python' },
        { slug: 'mcp-langchain-from-scratch', title: 'MCP Servers & Client from Scratch with LangChain', shortDesc: 'End-to-end weather/math/search servers consumed via `MultiServerMCPClient`.', difficulty: 'Advanced', readTimeMinutes: 35, keywords: ['LangChain', 'MultiServerMCPClient', 'from scratch'], language: 'Python' },
        { slug: 'mcp-multi-server-client', title: 'Multi-Server Clients & LangGraph Integration', shortDesc: 'Binding tools from multiple MCP servers into one cyclic LangGraph ReAct agent.', difficulty: 'Advanced', readTimeMinutes: 14, keywords: ['LangGraph', 'multi-server', 'ReAct'], language: 'Python' },
        { slug: 'mcp-structured-outputs-pagination', title: 'Structured Outputs, Errors & Pagination', shortDesc: 'Designing concise tool payloads, pagination cursors, and actionable error messages.', difficulty: 'Intermediate', readTimeMinutes: 10, keywords: ['pagination', 'schemas', 'errors'], language: 'Python' },
      ],
    },
    {
      number: 116,
      slug: 'mcp-security-production',
      title: 'Production MCP Security & Deployment',
      moduleSlug: 'mcp',
      description: 'Auth scoping, prompt-injection defense, tool poisoning checks, and remote deployment.',
      subtopics: [
        { slug: 'mcp-oauth-auth-scoping', title: 'OAuth Authentication & Per-User Scopes', shortDesc: 'Avoiding shared admin keys by forwarding delegated per-user permissions.', difficulty: 'Advanced', readTimeMinutes: 12, keywords: ['OAuth', 'RBAC', 'scopes', 'auth'], language: 'Conceptual' },
        { slug: 'mcp-security-prompt-injection', title: 'Prompt Injection, Tool Poisoning & Least Privilege', shortDesc: 'Auditing server descriptions, sanitizing responses, and gating write tools.', difficulty: 'Advanced', readTimeMinutes: 12, keywords: ['security', 'tool poisoning', 'least privilege'], language: 'Conceptual' },
        { slug: 'mcp-deployment-observability', title: 'Deploying & Monitoring Remote MCP Servers', shortDesc: 'Dockerizing MCP servers with health checks, structured logs, timeouts, and rate limits.', difficulty: 'Advanced', readTimeMinutes: 11, keywords: ['Docker', 'rate limits', 'observability'], language: 'YAML/Shell' },
      ],
    },
    {
      number: 117,
      slug: 'mcp-workflows-capstone',
      title: 'MCP with Agentic Workflows & Capstone',
      moduleSlug: 'mcp',
      description: 'Unifying MCP across Claude Code, Deep Agents, and a complete full-stack MCP build.',
      subtopics: [
        { slug: 'mcp-with-claude-code-deep-agents', title: 'Using MCP with Claude Code & Deep Agents', shortDesc: 'Pairing MCP servers with Skills, Hooks, Sub-agents, and progressive disclosure.', difficulty: 'Intermediate', readTimeMinutes: 12, keywords: ['Claude Code', 'Deep Agents', 'Skills'], language: 'Conceptual' },
        { slug: 'mcp-capstone-project', title: 'Capstone: Knowledge & API MCP Server', shortDesc: 'Ship a read-first SQLite + Docs Search MCP server wired to a LangGraph agent.', difficulty: 'Advanced', readTimeMinutes: 18, keywords: ['capstone', 'SQLite', 'RAG', 'FastMCP'], language: 'Python' },
      ],
    },
  ],
};
