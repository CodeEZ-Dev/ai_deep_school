import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { MODULE_ACCENT_STYLES } from '../../data/syllabus';
import type { ModuleSlug } from '../../types/curriculum';

const INTERVIEW_BANK: {
  moduleSlug: ModuleSlug;
  question: string;
  answer: string;
  lessonPath: string;
}[] = [
  {
    moduleSlug: 'python',
    question: 'What is the difference between a list and a tuple, and when does immutability matter?',
    answer: 'Lists are mutable sequences suitable for growing/updating data. Tuples are immutable sequences with slightly lower memory overhead, can be used as dictionary keys/set members when containing hashable items, and protect fixed records (coordinates, RGB values, DB rows) from accidental mutation.',
    lessonPath: '/python/tuples/',
  },
  {
    moduleSlug: 'python',
    question: 'How does Python manage memory and handle reference cycles?',
    answer: 'Python primarily frees objects immediately via reference counting when their count hits zero. Because reference cycles (A→B→A) keep counts above zero, Python also runs a generational cyclic garbage collector (gc module) across generations 0, 1, and 2.',
    lessonPath: '/python/garbage-collection/',
  },
  {
    moduleSlug: 'python',
    question: 'Why doesn’t multithreading speed up CPU-bound Python loops?',
    answer: 'CPython’s Global Interpreter Lock (GIL) allows only one thread to execute Python bytecode at a time. Multithreading shines for I/O-bound waiting (APIs, disk, scraping), while CPU-bound workloads require Multiprocessing (ProcessPoolExecutor) or vectorized C-backed libraries like NumPy.',
    lessonPath: '/python/processes-and-threads/',
  },
  {
    moduleSlug: 'statistics',
    question: 'Why do we divide sample variance by n − 1 instead of n?',
    answer: 'Using the sample mean x̄ instead of the unknown true mean μ slightly underestimates spread because data points are closer to their own sample mean. Dividing by n − 1 (Bessel’s correction) removes that downward bias and gives an unbiased estimator of population variance σ².',
    lessonPath: '/statistics/sample-variance-n-minus-1/',
  },
  {
    moduleSlug: 'statistics',
    question: 'Explain p-value in one accurate sentence a non-technical manager understands.',
    answer: 'The p-value is the probability of seeing a result at least as extreme as the one we observed, assuming the null hypothesis (no real effect) were true. It is NOT the probability that the null hypothesis itself is true.',
    lessonPath: '/statistics/p-values/',
  },
  {
    moduleSlug: 'statistics',
    question: 'What does the Central Limit Theorem guarantee and why do A/B tests rely on it?',
    answer: 'The CLT states that the distribution of sample means approaches a Normal distribution as sample size grows (often n ≥ 30), even when the underlying raw data is skewed. That lets analysts apply Z/t-tests and confidence intervals reliably to metrics like average order value.',
    lessonPath: '/statistics/central-limit-theorem/',
  },
  {
    moduleSlug: 'machine-learning',
    question: 'Explain the Bias-Variance Tradeoff with a concrete example.',
    answer: 'High bias (underfitting) happens when a model is too rigid — e.g. fitting a straight line to curved housing prices. High variance (overfitting) happens when a model memorizes noise — e.g. an unpruned depth-20 decision tree scoring 99% on train and 68% on test. Optimal models minimize total expected error via regularization, pruning, or ensembling.',
    lessonPath: '/machine-learning/bias-variance-tradeoff/',
  },
  {
    moduleSlug: 'machine-learning',
    question: 'Why does Lasso (L1) produce exact zeros while Ridge (L2) shrinks weights smoothly?',
    answer: 'The L1 constraint region is a diamond with sharp corners lying directly on the coordinate axes, so contours of the MSE loss often touch a corner first — setting weights to exact 0. The L2 sphere is smooth everywhere, shrinking correlated coefficients evenly toward zero without eliminating them.',
    lessonPath: '/machine-learning/regularization-mathematics/',
  },
  {
    moduleSlug: 'machine-learning',
    question: 'Compare Random Forest (bagging) vs XGBoost (boosting).',
    answer: 'Random Forest trains deep, independent trees in parallel on bootstrapped samples and averages them to reduce variance. XGBoost trains shallow trees sequentially where each tree fits the negative loss gradients (and Hessians) of prior errors to reduce bias, with built-in L1/L2 regularization.',
    lessonPath: '/machine-learning/xgboost-fundamentals/',
  },
  {
    moduleSlug: 'machine-learning',
    question: 'Why must feature scaling be fit only on the training set?',
    answer: 'Fitting StandardScaler on the full dataset leaks test-set mean and standard deviation into training, causing overly optimistic validation scores and silently degrading real-world performance. Always put scalers inside a scikit-learn Pipeline.',
    lessonPath: '/statistics/standardization/',
  },
  {
    moduleSlug: 'mlops',
    question: 'How do Docker containers differ from Virtual Machines?',
    answer: 'VMs virtualize hardware and include a full guest OS per instance (GBs, slow boot). Containers share the host OS kernel and isolate processes/filesystems using namespaces and cgroups (MBs, millisecond startup), ensuring reproducible ML environments.',
    lessonPath: '/mlops/containers-vs-vms/',
  },
  {
    moduleSlug: 'mlops',
    question: 'What belongs in a production MLOps pipeline beyond training a model?',
    answer: 'Reproducible data versioning (DVC), automated schema & drift validation (KS/PSI), experiment tracking (MLflow), model registry gates, containerized serving (Docker + FastAPI/BentoML), CI/CD (GitHub Actions), latency/error monitoring, and rollback plans.',
    lessonPath: '/mlops/network-security-project/',
  },
  {
    moduleSlug: 'nlp',
    question: 'When should you prefer Lemmatization over Stemming, and why keep stop words sometimes?',
    answer: 'Lemmatization returns valid dictionary words (e.g., "better" → "good") using vocabulary & POS tags, making it better for interpretability and semantics. For sentiment analysis, blind stop-word removal strips negations like "not" or "never", reversing meaning ("not good" → "good").',
    lessonPath: '/nlp/lemmatization/',
  },
  {
    moduleSlug: 'deep-learning',
    question: 'Why do LSTMs handle long sequences better than Simple RNNs?',
    answer: 'Simple RNNs repeatedly multiply gradients by recurrent weight matrices, causing exponential decay (vanishing gradients). LSTMs introduce an additive cell-state highway controlled by forget and input gates, letting useful gradients flow across many time steps.',
    lessonPath: '/deep-learning/lstm/',
  },
  {
    moduleSlug: 'deep-learning',
    question: 'In Transformers, why do we divide QKᵀ by √d_k before applying Softmax?',
    answer: 'As head dimension d_k grows, dot products grow in variance (proportional to d_k), pushing Softmax into flat saturated regions where gradients approach zero. Dividing by √d_k keeps variance near 1 so training remains stable.',
    lessonPath: '/deep-learning/scaled-dot-product-attention/',
  },
  {
    moduleSlug: 'deep-learning',
    question: 'How does masked self-attention work in GPT-style decoder models?',
    answer: 'An upper-triangular mask fills future positions with −∞ before Softmax. Since e^(−∞) = 0, token t can only attend to tokens ≤ t, preventing future leakage during parallel training and guaranteeing valid autoregressive generation.',
    lessonPath: '/deep-learning/masked-multi-head-attention/',
  },
  {
    moduleSlug: 'rag',
    question: 'How do you debug whether a bad RAG answer is a retrieval error or a generation error?',
    answer: 'Inspect top-k retrieved chunks first (context recall). If the answer isn’t inside the retrieved chunks, fix chunking, embeddings, or hybrid BM25 + dense search. If the right facts ARE present, tighten grounding prompts or upgrade the LLM reader.',
    lessonPath: '/rag/rag-architecture/',
  },
  {
    moduleSlug: 'rag',
    question: 'What are the 5 components of an AI Agent and when should you avoid using one?',
    answer: 'Planner, Memory, Tools, Executor, and Evaluator. Avoid autonomous agents for simple deterministic tasks where a 10-line rule-based script is cheaper, faster, and 100% reliable.',
    lessonPath: '/rag/ai-agents-fundamentals/',
  },
  {
    moduleSlug: 'rag',
    question: 'Who actually executes an API call during LLM Tool Calling?',
    answer: 'Your backend server! The LLM only emits structured JSON naming the tool and arguments. Your server validates auth, allowlists the tool, checks schema types, executes the API, and passes the result back.',
    lessonPath: '/rag/tool-calling-function-execution/',
  },
  {
    moduleSlug: 'genai',
    question: 'Compare LoRA vs QLoRA — and does merging adapters slow down inference?',
    answer: 'LoRA freezes W₀ and trains tiny low-rank matrices A & B (<1% params). QLoRA stores frozen W₀ in 4-bit NF4 precision to slash VRAM ~4×. Once merged via W₀ + (α/r)BA, inference adds zero extra latency.',
    lessonPath: '/genai/peft-lora-qlora/',
  },
  {
    moduleSlug: 'mcp',
    question: 'What is the Model Context Protocol (MCP) and what problem does it solve?',
    answer: 'MCP is an open standard connecting AI hosts/clients to reusable tool, resource, and prompt servers — turning O(N×M) custom glue connectors into O(N+M) standardized adapters.',
    lessonPath: '/mcp/mcp-introduction/',
  },
  {
    moduleSlug: 'genai',
    question: 'Explain the 3 stages of how ChatGPT-style models are trained.',
    answer: '1) Self-supervised Pretraining (next-token prediction on huge corpora). 2) Supervised Fine-Tuning / SFT on curated instruction-response pairs. 3) Alignment via RLHF or DPO to be helpful, honest, and safe.',
    lessonPath: '/genai/how-chatgpt-is-trained/',
  },
  {
    moduleSlug: 'agentic-ai',
    question: 'What differentiates Corrective RAG (CRAG), Adaptive RAG, and Vectorless RAG?',
    answer: 'CRAG grades retrieved chunks and triggers web-search fallback when relevance is weak. Adaptive RAG routes queries dynamically (direct LLM vs vectorstore vs web). Vectorless RAG (PageIndex) navigates hierarchical document TOC trees using LLM reasoning without embeddings.',
    lessonPath: '/agentic-ai/corrective-rag-theory/',
  },
  {
    moduleSlug: 'agentic-ai',
    question: 'How do LangGraph Checkpointers unlock HITL and time-travel debugging?',
    answer: 'By persisting a state snapshot after every node super-step keyed by `thread_id`, LangGraph can pause via `interrupt()`, await human approval/edits, resume cleanly via `Command(resume=...)`, or replay/fork from any past step.',
    lessonPath: '/agentic-ai/hitl-workflows/',
  },
  {
    moduleSlug: 'agentic-ai',
    question: 'Explain the 4 pillars of Context Engineering for long-horizon Deep Agents.',
    answer: 'Write (save scratchpads/plans externally), Select (retrieve skills & snippets JIT), Compress (summarize old turns while keeping IDs), and Isolate (delegate noisy exploration to clean sub-agent windows).',
    lessonPath: '/agentic-ai/context-engineering-types/',
  },
  {
    moduleSlug: 'mcp',
    question: 'Why must a Python stdio MCP server never write `print()` logs to stdout?',
    answer: 'In stdio transport, stdout carries strictly framed JSON-RPC 2.0 protocol messages. Any plain text debug print corrupts parsing on the client side — always route logs to `sys.stderr` or a file.',
    lessonPath: '/mcp/mcp-communication-jsonrpc/',
  },
  {
    moduleSlug: 'mcp',
    question: 'Differentiate MCP Tools, Resources, and Prompts.',
    answer: 'Tools are executable functions with side effects or computations; Resources expose passive read-only context via URIs; Prompts are reusable parameterized prompt templates exposed to hosts.',
    lessonPath: '/mcp/mcp-primitives-tools-resources-prompts/',
  },
  {
    moduleSlug: 'llm-finetune',
    question: 'Why do we assign label `-100` to subword continuations and special tokens when fine-tuning BERT for NER?',
    answer: 'PyTorch’s CrossEntropyLoss uses `ignore_index=-100` by default, so assigning `-100` to `[CLS]`, `[SEP]`, `[PAD]`, and continuation subwords ensures loss updates only true first-subword entity labels.',
    lessonPath: '/llm-finetune/ft-ner-align-labels/',
  },
  {
    moduleSlug: 'llm-finetune',
    question: 'In Knowledge Distillation (DistilBERT), why multiply the KL loss term by `T²`?',
    answer: 'Dividing logits by temperature `T` scales Softmax gradients by `1/T²`. Multiplying the distillation loss by `T²` keeps gradient magnitude balanced with the standard hard-label cross-entropy loss.',
    lessonPath: '/llm-finetune/ft-kd-explained/',
  },
];

export const InterviewsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('all');
  const [openIdx, setOpenIdx] = useState<Record<number, boolean>>({ 0: true });

  const filtered = INTERVIEW_BANK.filter((q) => filter === 'all' || q.moduleSlug === filter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2 max-w-3xl">
        <div className="badge bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300 border border-violet-200 dark:border-violet-800">
          <Briefcase className="h-3.5 w-3.5" /> Career Readiness
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          AI &amp; ML Interview Preparation
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Curated high-frequency questions across Python, Statistics, ML, MLOps, NLP, and Transformers — plus full role-play scenarios in Section 64.
        </p>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {['all', 'python', 'statistics', 'machine-learning', 'mlops', 'nlp', 'deep-learning', 'rag', 'genai', 'agentic-ai', 'mcp', 'llm-finetune'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setFilter(m)}
            className={`pill-tab capitalize ${
              filter === m
                ? 'bg-brand-600 text-white shadow-sm'
                : 'bg-white dark:bg-[#161930] border border-slate-200 dark:border-[#272c4d] text-slate-600 dark:text-slate-300'
            }`}
          >
            {m === 'all' ? 'All Topics' : m.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((item, idx) => {
          const isOpen = !!openIdx[idx];
          return (
            <div key={idx} className="card overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIdx((p) => ({ ...p, [idx]: !p[idx] }))}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <div className="space-y-1">
                  <span className={`badge ${MODULE_ACCENT_STYLES[item.moduleSlug].badge} capitalize`}>
                    {item.moduleSlug.replace('-', ' ')}
                  </span>
                  <h2 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                    {item.question}
                  </h2>
                </div>
                {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400 shrink-0" /> : <ChevronDown className="h-5 w-5 text-slate-400 shrink-0" />}
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{item.answer}</p>
                  <Link
                    to={item.lessonPath}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
                  >
                    Revise full lesson <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-brand-50 to-violet-50 dark:from-brand-950/30 dark:to-violet-950/30">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white">Ready for Mock Role-Play?</h3>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Practice ML Engineer, Data Scientist, AI Architect, and Project Presentation scenarios.
          </p>
        </div>
        <Link to="/deep-learning/technical-interview-role-play/" className="btn-primary shrink-0">
          Start Role-Play <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};
