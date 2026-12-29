import React from 'react';

const Boxes: React.FC<{ steps: { label: string; sub: string; color: string }[] }> = ({ steps }) => (
  <svg viewBox={`0 0 ${Math.max(steps.length * 158 + 16, 480)} 110`} className="w-full h-auto max-h-40">
    <defs>
      <marker id="aiArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    {steps.map((s, i) => {
      const x = i * 158 + 14;
      return (
        <g key={s.label}>
          <rect x={x} y="18" width="132" height="72" rx="12" fill={s.color} fillOpacity="0.14" stroke={s.color} strokeWidth="2" />
          <text x={x + 66} y="49" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">{s.label}</text>
          <text x={x + 66} y="68" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">{s.sub}</text>
          {i < steps.length - 1 && (
            <line x1={x + 132} y1="54" x2={x + 154} y2="54" stroke="#64748b" strokeWidth="2" markerEnd="url(#aiArr)" />
          )}
        </g>
      );
    })}
  </svg>
);

// ---------- MLOps: True Docker vs VM Side-by-Side ----------

export const DockerVsVmCompareSVG: React.FC = () => (
  <svg viewBox="0 0 640 195" className="w-full h-auto max-h-56">
    {/* VM Side */}
    <rect x="20" y="14" width="284" height="166" rx="14" fill="#f59e0b" fillOpacity="0.09" stroke="#f59e0b" strokeWidth="2" />
    <text x="162" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#d97706">Virtual Machines (Heavy)</text>
    <rect x="40" y="48" width="114" height="30" rx="6" fill="#3b82f6" fillOpacity="0.22" />
    <text x="97" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">App A + Bins</text>
    <rect x="170" y="48" width="114" height="30" rx="6" fill="#8b5cf6" fillOpacity="0.22" />
    <text x="227" y="67" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">App B + Bins</text>
    <rect x="40" y="84" width="114" height="28" rx="6" fill="#f43f5e" fillOpacity="0.25" />
    <text x="97" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e11d48">Guest OS (GBs)</text>
    <rect x="170" y="84" width="114" height="28" rx="6" fill="#f43f5e" fillOpacity="0.25" />
    <text x="227" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#e11d48">Guest OS (GBs)</text>
    <rect x="40" y="118" width="244" height="24" rx="6" fill="#64748b" fillOpacity="0.22" />
    <text x="162" y="134" textAnchor="middle" fontSize="10" className="fill-slate-700 dark:fill-slate-200">Hypervisor</text>
    <rect x="40" y="148" width="244" height="22" rx="6" fill="#64748b" fillOpacity="0.32" />
    <text x="162" y="163" textAnchor="middle" fontSize="10" className="fill-slate-800 dark:fill-slate-100">Host OS + Hardware</text>

    {/* Docker Side */}
    <rect x="336" y="14" width="284" height="166" rx="14" fill="#10b981" fillOpacity="0.09" stroke="#10b981" strokeWidth="2" />
    <text x="478" y="36" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#059669">Docker Containers (Fast &amp; Light)</text>
    <rect x="356" y="64" width="114" height="44" rx="6" fill="#3b82f6" fillOpacity="0.22" />
    <text x="413" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Container A</text>
    <text x="413" y="100" textAnchor="middle" fontSize="9.5" className="fill-slate-600 dark:fill-slate-300">App + Libs (MBs)</text>
    <rect x="486" y="64" width="114" height="44" rx="6" fill="#8b5cf6" fillOpacity="0.22" />
    <text x="543" y="84" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Container B</text>
    <text x="543" y="100" textAnchor="middle" fontSize="9.5" className="fill-slate-600 dark:fill-slate-300">App + Libs (MBs)</text>
    <rect x="356" y="114" width="244" height="28" rx="6" fill="#10b981" fillOpacity="0.24" />
    <text x="478" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">Docker Engine (Namespaces / cgroups)</text>
    <rect x="356" y="148" width="244" height="22" rx="6" fill="#64748b" fillOpacity="0.32" />
    <text x="478" y="163" textAnchor="middle" fontSize="10" className="fill-slate-800 dark:fill-slate-100">Shared Host OS Kernel + Hardware</text>
  </svg>
);

export const GitBranchGraphSVG: React.FC = () => (
  <svg viewBox="0 0 600 155" className="w-full h-auto max-h-44">
    <line x1="70" y1="96" x2="530" y2="96" stroke="#3b82f6" strokeWidth="3" />
    <path d="M 180 96 C 210 96, 215 44, 245 44 L 385 44 C 415 44, 420 96, 450 96" fill="none" stroke="#10b981" strokeWidth="3" />
    {[70, 180, 450, 530].map((x, i) => (
      <circle key={i} cx={x} cy="96" r="10" fill="#3b82f6" stroke="#0f172a" strokeWidth="2" />
    ))}
    {[260, 340].map((x, i) => (
      <circle key={i} cx={x} cy="44" r="9" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
    ))}
    <text x="70" y="126" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">init</text>
    <text x="180" y="126" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">branch</text>
    <text x="300" y="24" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#10b981">feature/model-v2 commits</text>
    <text x="450" y="126" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3b82f6">merge / PR</text>
    <text x="530" y="126" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">push main</text>
  </svg>
);

// ---------- NLP Visual Architectures ----------

export const TfidfBowSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Corpus Docs', sub: '"AI is fun", "AI data"', color: '#3b82f6' },
      { label: 'Vocabulary', sub: 'Unique n-grams', color: '#8b5cf6' },
      { label: 'TF × IDF Matrix', sub: 'Weight rare terms', color: '#f59e0b' },
      { label: 'Sparse Vectors', sub: 'Ready for ML', color: '#10b981' },
    ]}
  />
);

export const WordEmbeddingsSVG: React.FC = () => (
  <svg viewBox="0 0 560 175" className="w-full h-auto max-h-48">
    <line x1="60" y1="145" x2="500" y2="145" stroke="#94a3b8" strokeWidth="1.2" />
    <line x1="60" y1="20" x2="60" y2="145" stroke="#94a3b8" strokeWidth="1.2" />
    {/* King / Queen */}
    <circle cx="150" cy="48" r="8" fill="#6366f1" />
    <text x="150" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">king</text>
    <circle cx="310" cy="48" r="8" fill="#ec4899" />
    <text x="310" y="34" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">queen</text>
    {/* Man / Woman */}
    <circle cx="150" cy="112" r="8" fill="#3b82f6" />
    <text x="150" y="132" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">man</text>
    <circle cx="310" cy="112" r="8" fill="#10b981" />
    <text x="310" y="132" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">woman</text>
    {/* Parallel semantic arrows */}
    <line x1="158" y1="48" x2="298" y2="48" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
    <line x1="158" y1="112" x2="298" y2="112" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 3" />
    <rect x="366" y="54" width="166" height="58" rx="12" fill="#f59e0b" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="449" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">Vector Arithmetic</text>
    <text x="449" y="98" textAnchor="middle" fontSize="10.5" className="fill-slate-800 dark:fill-slate-100">king − man + woman ≈ queen</text>
  </svg>
);

// ---------- Deep Learning Specializations ----------

export const BackpropFlowSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <defs>
      <marker id="bpFwd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#3b82f6" />
      </marker>
      <marker id="bpRev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#f43f5e" />
      </marker>
    </defs>
    {[
      { x: 24, l: 'Input x', c: '#3b82f6' },
      { x: 184, l: 'Layer 1 (W₁)', c: '#8b5cf6' },
      { x: 344, l: 'Layer 2 (W₂)', c: '#06b6d4' },
      { x: 504, l: 'Loss J(ŷ, y)', c: '#f43f5e' },
    ].map((b) => (
      <g key={b.l}>
        <rect x={b.x} y="54" width="114" height="54" rx="12" fill={b.c} fillOpacity="0.16" stroke={b.c} strokeWidth="2" />
        <text x={b.x + 57} y="85" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">{b.l}</text>
      </g>
    ))}
    <line x1="60" y1="30" x2="560" y2="30" stroke="#3b82f6" strokeWidth="2.4" markerEnd="url(#bpFwd)" />
    <text x="310" y="21" textAnchor="middle" fontSize="11" fontWeight="700" fill="#3b82f6">Forward Pass: compute predictions ŷ &amp; Loss</text>
    <line x1="560" y1="136" x2="60" y2="136" stroke="#f43f5e" strokeWidth="2.4" markerEnd="url(#bpRev)" />
    <text x="310" y="155" textAnchor="middle" fontSize="11" fontWeight="700" fill="#e11d48">Backward Pass (Chain Rule): ∂J/∂W = ∂J/∂ŷ · ∂ŷ/∂W → Update Weights</text>
  </svg>
);

export const BiRnnSVG: React.FC = () => (
  <svg viewBox="0 0 600 175" className="w-full h-auto max-h-48">
    {[110, 240, 370, 500].map((x, i) => (
      <g key={i}>
        <rect x={x - 36} y="24" width="72" height="34" rx="8" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="1.8" />
        <text x={x} y="45" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#3b82f6">→ hₜ{i + 1}</text>
        <rect x={x - 36} y="80" width="72" height="34" rx="8" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1.8" />
        <text x={x} y="101" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">← hₜ{i + 1}</text>
        <text x={x} y="148" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">x{i + 1}</text>
        {i < 3 && (
          <>
            <line x1={x + 36} y1="41" x2={x + 92} y2="41" stroke="#3b82f6" strokeWidth="2" />
            <line x1={x + 92} y1="97" x2={x + 36} y2="97" stroke="#10b981" strokeWidth="2" />
          </>
        )}
      </g>
    ))}
    <text x="300" y="168" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
      Concatenates past context (→) and future context (←) at every token position
    </text>
  </svg>
);

export const LoraAdapterSVG: React.FC = () => (
  <svg viewBox="0 0 600 185" className="w-full h-auto max-h-52">
    <rect x="60" y="64" width="90" height="58" rx="10" fill="#64748b" fillOpacity="0.16" stroke="#64748b" strokeWidth="2" />
    <text x="105" y="97" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Input x</text>

    {/* Frozen W0 */}
    <line x1="150" y1="80" x2="220" y2="52" stroke="#3b82f6" strokeWidth="2" />
    <rect x="220" y="20" width="160" height="62" rx="12" fill="#3b82f6" fillOpacity="0.18" stroke="#3b82f6" strokeWidth="2" />
    <text x="300" y="47" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Frozen W₀ (d × k)</text>
    <text x="300" y="66" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">No gradients stored!</text>

    {/* LoRA Path */}
    <line x1="150" y1="106" x2="220" y2="134" stroke="#10b981" strokeWidth="2" />
    <rect x="220" y="106" width="70" height="54" rx="10" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2" />
    <text x="255" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">A (r×k)</text>
    <line x1="290" y1="133" x2="310" y2="133" stroke="#10b981" strokeWidth="2" />
    <rect x="310" y="106" width="70" height="54" rx="10" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2" />
    <text x="345" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">B (d×r)</text>

    {/* Sum node */}
    <line x1="380" y1="51" x2="440" y2="82" stroke="#3b82f6" strokeWidth="2" />
    <line x1="380" y1="133" x2="440" y2="104" stroke="#10b981" strokeWidth="2" />
    <circle cx="456" cy="93" r="18" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="2" />
    <text x="456" y="98" textAnchor="middle" fontSize="16" fontWeight="700" fill="#8b5cf6">+</text>

    <line x1="474" y1="93" x2="500" y2="93" stroke="#8b5cf6" strokeWidth="2" />
    <rect x="500" y="64" width="84" height="58" rx="10" fill="#8b5cf6" fillOpacity="0.16" stroke="#8b5cf6" strokeWidth="2" />
    <text x="542" y="97" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#8b5cf6">Output</text>
    <text x="300" y="177" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
      W = W₀ + (α/r) · B·A — trains &lt;1% params; merges cleanly for zero extra inference latency!
    </text>
  </svg>
);

export const ClaudeCodeArchSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Main Agent', sub: 'Plan & coordinate', color: '#6366f1' },
      { label: 'Skills & Hooks', sub: 'Rules & auto-checks', color: '#8b5cf6' },
      { label: 'Sub-Agents', sub: 'Parallel isolated', color: '#06b6d4' },
      { label: 'MCP & Tools', sub: 'Files, shell, git', color: '#10b981' },
    ]}
  />
);

export const InterviewRoleplaySVG: React.FC = () => (
  <Boxes
    steps={[
      { label: '1. Scope Goal', sub: 'Metrics & constraints', color: '#3b82f6' },
      { label: '2. Architect', sub: 'Data → Model → API', color: '#8b5cf6' },
      { label: '3. Trade-offs', sub: 'Cost / latency / risk', color: '#f59e0b' },
      { label: '4. Defend QA', sub: 'Eval & failure modes', color: '#10b981' },
    ]}
  />
);

// ---------- GenAI, Pydantic & MCP Visual Architectures ----------

export const GenAiParadigmSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Prompt / Context', sub: 'Text, docs, image', color: '#3b82f6' },
      { label: 'Foundation Model', sub: 'Pretrained + Aligned', color: '#8b5cf6' },
      { label: 'Decode & Sample', sub: 'Temp / Top-p / Tokens', color: '#f59e0b' },
      { label: 'Generated Output', sub: 'Text, code, image, audio', color: '#10b981' },
    ]}
  />
);

export const HuggingFaceFlowSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'HF Hub', sub: 'Models & Datasets', color: '#f59e0b' },
      { label: 'AutoTokenizer', sub: 'Text → input_ids', color: '#3b82f6' },
      { label: 'Pipeline / Model', sub: 'Infer or fine-tune', color: '#8b5cf6' },
      { label: 'Output / Space', sub: 'Summarize / TTS / Img', color: '#10b981' },
    ]}
  />
);

export const PromptEngFlowSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'System Role', sub: 'Persona & rules', color: '#6366f1' },
      { label: 'Context + Examples', sub: 'Few-shot grounding', color: '#3b82f6' },
      { label: 'Reasoning Task', sub: 'CoT step-by-step', color: '#f59e0b' },
      { label: 'Output Contract', sub: 'Strict JSON / format', color: '#10b981' },
    ]}
  />
);

export const OpenSourceLlmSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Open Weights', sub: 'Llama / Mistral / Qwen', color: '#3b82f6' },
      { label: 'Quantize (GGUF)', sub: '4-bit / 8-bit memory', color: '#f59e0b' },
      { label: 'Local / vLLM', sub: 'Ollama / Groq serve', color: '#8b5cf6' },
      { label: 'Private App API', sub: 'Zero data egress', color: '#10b981' },
    ]}
  />
);

export const PydanticSchemaSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Raw JSON / LLM', sub: 'Untrusted dict/text', color: '#f59e0b' },
      { label: 'BaseModel Check', sub: 'Types & Field rules', color: '#6366f1' },
      { label: 'Valid Object', sub: 'Coerced Python model', color: '#10b981' },
      { label: 'Or Reject Error', sub: 'Explicit schema msg', color: '#f43f5e' },
    ]}
  />
);

export const McpArchitectureSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'MCP Host', sub: 'Claude / Cursor / App', color: '#6366f1' },
      { label: 'MCP Client', sub: '1:1 session manager', color: '#3b82f6' },
      { label: 'JSON-RPC 2.0', sub: 'stdio / Stream HTTP', color: '#f59e0b' },
      { label: 'MCP Server', sub: 'Tools · Resources · Prompts', color: '#8b5cf6' },
      { label: 'Data & APIs', sub: 'DB, Git, Slack, Docs', color: '#10b981' },
    ]}
  />
);

export const BertEncoderSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'WordPiece Input', sub: '[CLS] w₁ [MASK] [SEP]', color: '#3b82f6' },
      { label: 'Bidirectional Enc', sub: '12/24 Self-Attn Layers', color: '#8b5cf6' },
      { label: 'MLM Head (15%)', sub: 'Predict masked token', color: '#f59e0b' },
      { label: 'Task / NSP Head', sub: 'Classif · NER · QA', color: '#10b981' },
    ]}
  />
);

export const KnowledgeDistillationSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Teacher (BERT)', sub: '12L Frozen Logits', color: '#3b82f6' },
      { label: 'Soft Targets (T)', sub: 'softmax(z / T)', color: '#f59e0b' },
      { label: 'KL + Hard Loss', sub: 'T² · L_KD + L_CE', color: '#8b5cf6' },
      { label: 'Student Model', sub: 'Distil/Mobile/Tiny', color: '#10b981' },
    ]}
  />
);

export const VitPatchesSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'RGB Image', sub: '224 × 224 × 3', color: '#3b82f6' },
      { label: '16×16 Patches', sub: '196 flat tokens', color: '#f59e0b' },
      { label: 'ViT Encoder', sub: '[CLS] + Pos + Attn', color: '#8b5cf6' },
      { label: 'Linear Head', sub: 'Food class probs', color: '#10b981' },
    ]}
  />
);

export const AudioLlmTtsSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Text + Ref Clip', sub: 'Prompt & 5–15s voice', color: '#3b82f6' },
      { label: 'Speech Codec', sub: '12 / 25 Hz RVQ tokens', color: '#f59e0b' },
      { label: 'Backbone LLM', sub: 'Multi-token predict', color: '#8b5cf6' },
      { label: 'Neural Vocoder', sub: 'HD cloned waveform', color: '#10b981' },
    ]}
  />
);

export const SelfLearnRoadmapSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: '1. Read Simple', sub: '15 min · Core concept', color: '#3b82f6' },
      { label: '2. Run & Tweak', sub: '15 min · Break code', color: '#8b5cf6' },
      { label: '3. Auto-Check', sub: '10 min · Verify output', color: '#f59e0b' },
      { label: '4. Build Tiny', sub: '20 min · Weekly project', color: '#10b981' },
    ]}
  />
);

export const VectorDotProductSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="20" y="26" width="150" height="110" rx="14" fill="#3b82f6" fillOpacity="0.14" stroke="#3b82f6" strokeWidth="2" />
    <text x="95" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Vector a</text>
    <text x="95" y="84" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[2,  3,  4]</text>
    <text x="95" y="114" textAnchor="middle" fontSize="10" className="fill-slate-500">Features</text>

    <text x="195" y="86" textAnchor="middle" fontSize="22" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">·</text>

    <rect x="220" y="26" width="150" height="110" rx="14" fill="#8b5cf6" fillOpacity="0.14" stroke="#8b5cf6" strokeWidth="2" />
    <text x="295" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#8b5cf6">Vector b</text>
    <text x="295" y="84" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[1,  0,  5]</text>
    <text x="295" y="114" textAnchor="middle" fontSize="10" className="fill-slate-500">Weights</text>

    <text x="396" y="86" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">=</text>

    <rect x="422" y="26" width="198" height="110" rx="14" fill="#10b981" fillOpacity="0.14" stroke="#10b981" strokeWidth="2" />
    <text x="521" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">Scalar Score</text>
    <text x="521" y="82" textAnchor="middle" fontSize="11.5" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">2×1 + 3×0 + 4×5</text>
    <text x="521" y="112" textAnchor="middle" fontSize="18" fontWeight="800" fill="#10b981">= 22</text>
  </svg>
);

export const MatrixMultiplySVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="20" y="28" width="150" height="106" rx="12" fill="#3b82f6" fillOpacity="0.14" stroke="#3b82f6" strokeWidth="2" />
    <text x="95" y="58" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#3b82f6">Matrix A</text>
    <text x="95" y="86" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">(m × k)</text>
    <text x="95" y="112" textAnchor="middle" fontSize="10" className="fill-slate-500">m rows · k cols</text>

    <text x="195" y="86" textAnchor="middle" fontSize="20" fontWeight="700" fill="#f59e0b">@</text>

    <rect x="220" y="28" width="150" height="106" rx="12" fill="#8b5cf6" fillOpacity="0.14" stroke="#8b5cf6" strokeWidth="2" />
    <text x="295" y="58" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#8b5cf6">Matrix B</text>
    <text x="295" y="86" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">(k × n)</text>
    <text x="295" y="112" textAnchor="middle" fontSize="10" className="fill-slate-500">Inner k must match!</text>

    <text x="396" y="86" textAnchor="middle" fontSize="20" fontWeight="700" className="fill-slate-600 dark:fill-slate-300">=</text>

    <rect x="422" y="28" width="198" height="106" rx="12" fill="#10b981" fillOpacity="0.14" stroke="#10b981" strokeWidth="2" />
    <text x="521" y="58" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#059669">Output A @ B</text>
    <text x="521" y="86" textAnchor="middle" fontSize="14" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">(m × n)</text>
    <text x="521" y="112" textAnchor="middle" fontSize="10" className="fill-slate-500">Outer shapes survive</text>

    <rect x="130" y="142" width="380" height="18" rx="6" fill="#f59e0b" fillOpacity="0.14" />
    <text x="320" y="155" textAnchor="middle" fontSize="10" fontWeight="700" fill="#d97706">
      Neural Layer Example: (32 × 128) @ (128 × 64) → (32 × 64)
    </text>
  </svg>
);

export const MatrixTransposeSVG: React.FC = () => (
  <svg viewBox="0 0 600 165" className="w-full h-auto max-h-48">
    <rect x="40" y="34" width="160" height="96" rx="12" fill="#3b82f6" fillOpacity="0.14" stroke="#3b82f6" strokeWidth="2" />
    <text x="120" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">A  (2 × 3)</text>
    <text x="120" y="84" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[ 1   2   3 ]</text>
    <text x="120" y="108" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[ 4   5   6 ]</text>

    <text x="300" y="78" textAnchor="middle" fontSize="12" fontWeight="700" fill="#f59e0b">Transpose (Aᵀ)</text>
    <line x1="216" y1="88" x2="384" y2="88" stroke="#f59e0b" strokeWidth="2.4" />
    <polygon points="379,83 387,88 379,93" fill="#f59e0b" />
    <text x="300" y="106" textAnchor="middle" fontSize="10" className="fill-slate-500">Rows ⇄ Columns</text>

    <rect x="400" y="20" width="160" height="126" rx="12" fill="#10b981" fillOpacity="0.14" stroke="#10b981" strokeWidth="2" />
    <text x="480" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">Aᵀ  (3 × 2)</text>
    <text x="480" y="72" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[ 1   4 ]</text>
    <text x="480" y="98" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[ 2   5 ]</text>
    <text x="480" y="124" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">[ 3   6 ]</text>
  </svg>
);
