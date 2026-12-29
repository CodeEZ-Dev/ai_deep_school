import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';

const TOOLTIP_STYLE = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '12px',
};

const Boxes: React.FC<{ steps: { label: string; sub: string; color: string }[] }> = ({ steps }) => (
  <svg viewBox={`0 0 ${Math.max(steps.length * 158 + 16, 480)} 110`} className="w-full h-auto max-h-40">
    <defs>
      <marker id="pmArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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
            <line x1={x + 132} y1="54" x2={x + 154} y2="54" stroke="#64748b" strokeWidth="2" markerEnd="url(#pmArr)" />
          )}
        </g>
      );
    })}
  </svg>
);

// ---------- Python Visual Architectures ----------

export const PythonFunctionsSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Arguments (in)', sub: 'Parameters / *args', color: '#3b82f6' },
      { label: 'Function Body', sub: 'Local scope logic', color: '#8b5cf6' },
      { label: 'Transform', sub: 'map / filter / lambda', color: '#f59e0b' },
      { label: 'Return Value', sub: 'Reusable output', color: '#10b981' },
    ]}
  />
);

export const PythonModulesSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="20" y="18" width="210" height="130" rx="14" fill="#3b82f6" fillOpacity="0.12" stroke="#3b82f6" strokeWidth="2" />
    <text x="125" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">my_package/ (Folder)</text>
    <text x="42" y="70" fontSize="11" className="fill-slate-800 dark:fill-slate-200">├── __init__.py</text>
    <text x="42" y="92" fontSize="11" className="fill-slate-800 dark:fill-slate-200">├── math_utils.py</text>
    <text x="42" y="114" fontSize="11" className="fill-slate-800 dark:fill-slate-200">└── io_helpers.py</text>
    <text x="42" y="136" fontSize="10" className="fill-slate-500">+ Python Stdlib (os, math, json)</text>

    <line x1="234" y1="83" x2="296" y2="83" stroke="#64748b" strokeWidth="2.2" />
    <polygon points="291,78 299,83 291,88" fill="#64748b" />
    <text x="265" y="72" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-500">import</text>

    <rect x="304" y="34" width="146" height="98" rx="12" fill="#8b5cf6" fillOpacity="0.14" stroke="#8b5cf6" strokeWidth="2" />
    <text x="377" y="64" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#8b5cf6">sys.modules Cache</text>
    <text x="377" y="88" textAnchor="middle" fontSize="10" className="fill-slate-700 dark:fill-slate-300">Loads once, caches</text>
    <text x="377" y="106" textAnchor="middle" fontSize="10" className="fill-slate-700 dark:fill-slate-300">module namespace</text>

    <line x1="454" y1="83" x2="492" y2="83" stroke="#64748b" strokeWidth="2.2" />
    <polygon points="487,78 495,83 487,88" fill="#64748b" />

    <rect x="498" y="34" width="122" height="98" rx="12" fill="#10b981" fillOpacity="0.14" stroke="#10b981" strokeWidth="2" />
    <text x="559" y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#10b981">app.py</text>
    <text x="559" y="92" textAnchor="middle" fontSize="10" className="fill-slate-700 dark:fill-slate-300">Clean modular</text>
    <text x="559" y="108" textAnchor="middle" fontSize="10" className="fill-slate-700 dark:fill-slate-300">calls</text>
  </svg>
);

export const PythonFileIOSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'File Path', sub: 'pathlib.Path(...)', color: '#3b82f6' },
      { label: 'with open(...)', sub: 'Modes: r / w / a / rb', color: '#8b5cf6' },
      { label: 'Read / Write', sub: 'Text, CSV, JSON', color: '#f59e0b' },
      { label: 'Auto Close', sub: 'Safe context exit', color: '#10b981' },
    ]}
  />
);

export const PythonExceptionSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="18" y="54" width="122" height="58" rx="12" fill="#3b82f6" fillOpacity="0.16" stroke="#3b82f6" strokeWidth="2" />
    <text x="79" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">try:</text>
    <text x="79" y="98" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Risky operation</text>

    <line x1="140" y1="68" x2="210" y2="38" stroke="#f43f5e" strokeWidth="2" />
    <text x="172" y="42" fontSize="9.5" fontWeight="700" fill="#f43f5e">Error!</text>
    <rect x="212" y="14" width="166" height="50" rx="12" fill="#f43f5e" fillOpacity="0.15" stroke="#f43f5e" strokeWidth="2" />
    <text x="295" y="36" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#e11d48">except ErrorType:</text>
    <text x="295" y="53" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Recover / log cleanly</text>

    <line x1="140" y1="98" x2="210" y2="128" stroke="#10b981" strokeWidth="2" />
    <text x="170" y="128" fontSize="9.5" fontWeight="700" fill="#10b981">No Error</text>
    <rect x="212" y="102" width="166" height="50" rx="12" fill="#10b981" fillOpacity="0.15" stroke="#10b981" strokeWidth="2" />
    <text x="295" y="124" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#059669">else:</text>
    <text x="295" y="141" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Success-only code</text>

    <line x1="378" y1="39" x2="452" y2="74" stroke="#64748b" strokeWidth="1.8" />
    <line x1="378" y1="127" x2="452" y2="92" stroke="#64748b" strokeWidth="1.8" />

    <rect x="454" y="50" width="166" height="66" rx="12" fill="#8b5cf6" fillOpacity="0.16" stroke="#8b5cf6" strokeWidth="2" />
    <text x="537" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fill="#8b5cf6">finally:</text>
    <text x="537" y="98" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">ALWAYS runs (cleanup)</text>
  </svg>
);

export const PythonAdvancedSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Iterators & Gen', sub: 'Lazy yield stream', color: '#3b82f6' },
      { label: 'Decorators @fn', sub: 'Wrap behavior cleanly', color: '#8b5cf6' },
      { label: 'Context Mgrs', sub: 'with __enter__/__exit__', color: '#f59e0b' },
      { label: 'Type Hints', sub: 'Clear contracts', color: '#10b981' },
    ]}
  />
);

export const PythonPandasSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'NumPy Arrays', sub: 'Vectorized C math', color: '#3b82f6' },
      { label: 'DataFrame', sub: 'Labeled 2D table', color: '#8b5cf6' },
      { label: 'Clean & Filter', sub: 'dropna / loc / mask', color: '#f59e0b' },
      { label: 'Group & Agg', sub: 'groupby / pivot', color: '#10b981' },
    ]}
  />
);

export const PythonSQLiteSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Python App', sub: 'sqlite3.connect()', color: '#3b82f6' },
      { label: 'Cursor + SQL', sub: 'Parameterized (?, ?)', color: '#8b5cf6' },
      { label: 'SQLite .db File', sub: 'CRUD / Tables / ACID', color: '#f59e0b' },
      { label: 'Rows & Commit', sub: 'fetchall() + close()', color: '#10b981' },
    ]}
  />
);

export const PythonLoggingSVG: React.FC = () => (
  <svg viewBox="0 0 640 135" className="w-full h-auto max-h-40">
    {[
      { l: 'DEBUG', c: '#64748b', n: '10' },
      { l: 'INFO', c: '#3b82f6', n: '20' },
      { l: 'WARNING', c: '#f59e0b', n: '30' },
      { l: 'ERROR', c: '#f43f5e', n: '40' },
      { l: 'CRITICAL', c: '#be123c', n: '50' },
    ].map((lvl, i) => {
      const x = 18 + i * 124;
      return (
        <g key={lvl.l}>
          <rect x={x} y="26" width="110" height="58" rx="10" fill={lvl.c} fillOpacity="0.16" stroke={lvl.c} strokeWidth="2" />
          <text x={x + 55} y="53" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={lvl.c}>{lvl.l}</text>
          <text x={x + 55} y="70" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Level {lvl.n}</text>
          {i < 4 && <line x1={x + 110} y1="55" x2={x + 122} y2="55" stroke="#64748b" strokeWidth="2" />}
        </g>
      );
    })}
    <text x="320" y="114" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
      Logger → Formatter (timestamp, level, msg) → Handlers (Console / Rotating File)
    </text>
  </svg>
);

export const PythonConcurrencySVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="18" y="18" width="286" height="130" rx="14" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="2" />
    <text x="161" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Multithreading (ThreadPool)</text>
    <text x="161" y="66" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">Shared memory · Subject to GIL</text>
    <rect x="46" y="80" width="230" height="24" rx="6" fill="#3b82f6" fillOpacity="0.2" />
    <text x="161" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Best for: I/O-bound (HTTP, Scraping, Disk)</text>
    <text x="161" y="128" textAnchor="middle" fontSize="10" className="fill-slate-500">Lightweight · Overlapping wait times</text>

    <rect x="336" y="18" width="286" height="130" rx="14" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="2" />
    <text x="479" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">Multiprocessing (ProcessPool)</text>
    <text x="479" y="66" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">Separate memory · Separate GIL per core</text>
    <rect x="364" y="80" width="230" height="24" rx="6" fill="#10b981" fillOpacity="0.2" />
    <text x="479" y="96" textAnchor="middle" fontSize="10.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Best for: CPU-bound (Math, Training, Images)</text>
    <text x="479" y="128" textAnchor="middle" fontSize="10" className="fill-slate-500">True multi-core parallelism</text>
  </svg>
);

export const PythonFlaskSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'HTTP Client', sub: 'GET / POST / PUT / DEL', color: '#3b82f6' },
      { label: 'Flask Route', sub: '@app.route("/items")', color: '#8b5cf6' },
      { label: 'Handler Logic', sub: 'Validate & compute', color: '#f59e0b' },
      { label: 'Response', sub: 'Jinja HTML or JSON', color: '#10b981' },
    ]}
  />
);

export const PythonStreamlitSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Python Script', sub: 'app.py top-to-bottom', color: '#3b82f6' },
      { label: 'UI Widgets', sub: 'Sliders, Upload, Form', color: '#8b5cf6' },
      { label: 'Cached ML Model', sub: '@st.cache_resource', color: '#f59e0b' },
      { label: 'Live Web App', sub: 'Charts & predictions', color: '#10b981' },
    ]}
  />
);

// ---------- Machine Learning Visual Architectures ----------

export const MlOverviewSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    {[
      { x: 18, c: '#3b82f6', t: 'Supervised', s: 'Labeled (X, y)', ex: 'Regression & Classif.' },
      { x: 224, c: '#8b5cf6', t: 'Unsupervised', s: 'Unlabeled (X only)', ex: 'Clustering & PCA' },
      { x: 430, c: '#10b981', t: 'Reinforcement', s: 'Reward & Policy', ex: 'Agents & Control' },
    ].map((b) => (
      <g key={b.t}>
        <rect x={b.x} y="20" width="192" height="122" rx="14" fill={b.c} fillOpacity="0.13" stroke={b.c} strokeWidth="2" />
        <text x={b.x + 96} y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill={b.c}>{b.t}</text>
        <text x={b.x + 96} y="82" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">{b.s}</text>
        <text x={b.x + 96} y="108" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">{b.ex}</text>
      </g>
    ))}
  </svg>
);

export const MlLifecycleSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: '1. Problem & Data', sub: 'Ingest + EDA', color: '#3b82f6' },
      { label: '2. Features', sub: 'Split, clean, scale', color: '#8b5cf6' },
      { label: '3. Train & CV', sub: 'Tune hyperparams', color: '#f59e0b' },
      { label: '4. Eval & Export', sub: 'Metrics + Pickle', color: '#06b6d4' },
      { label: '5. Serve API', sub: 'Prediction pipeline', color: '#10b981' },
    ]}
  />
);

export const RegularizationSVG: React.FC = () => (
  <svg viewBox="0 0 640 185" className="w-full h-auto max-h-52">
    {/* L1 Lasso Diamond */}
    <rect x="20" y="14" width="282" height="156" rx="14" fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="161" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Lasso (L1): Sparse Exact Zeros</text>
    <line x1="80" y1="100" x2="242" y2="100" stroke="#94a3b8" strokeWidth="1.2" />
    <line x1="161" y1="48" x2="161" y2="152" stroke="#94a3b8" strokeWidth="1.2" />
    <polygon points="161,58 203,100 161,142 119,100" fill="#3b82f6" fillOpacity="0.25" stroke="#3b82f6" strokeWidth="2.2" />
    <ellipse cx="222" cy="70" rx="28" ry="18" fill="none" stroke="#f43f5e" strokeWidth="1.8" />
    <circle cx="161" cy="58" r="5" fill="#10b981" />
    <text x="161" y="160" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Sharp corners hit axes → w₁ = 0 (feature select!)</text>

    {/* L2 Ridge Circle */}
    <rect x="338" y="14" width="282" height="156" rx="14" fill="#8b5cf6" fillOpacity="0.08" stroke="#8b5cf6" strokeWidth="1.8" />
    <text x="479" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#8b5cf6">Ridge (L2): Smooth Shrinkage</text>
    <line x1="398" y1="100" x2="560" y2="100" stroke="#94a3b8" strokeWidth="1.2" />
    <line x1="479" y1="48" x2="479" y2="152" stroke="#94a3b8" strokeWidth="1.2" />
    <circle cx="479" cy="100" r="40" fill="#8b5cf6" fillOpacity="0.22" stroke="#8b5cf6" strokeWidth="2.2" />
    <ellipse cx="536" cy="66" rx="28" ry="18" fill="none" stroke="#f43f5e" strokeWidth="1.8" />
    <circle cx="511" cy="76" r="5" fill="#10b981" />
    <text x="479" y="160" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Smooth sphere shrinks weights near 0 smoothly</text>
  </svg>
);

export const RocAucChart: React.FC = () => {
  const data = [
    { fpr: 0, tpr: 0, rand: 0 },
    { fpr: 0.05, tpr: 0.42, rand: 0.05 },
    { fpr: 0.12, tpr: 0.68, rand: 0.12 },
    { fpr: 0.22, tpr: 0.84, rand: 0.22 },
    { fpr: 0.35, tpr: 0.91, rand: 0.35 },
    { fpr: 0.55, tpr: 0.96, rand: 0.55 },
    { fpr: 0.8, tpr: 0.99, rand: 0.8 },
    { fpr: 1, tpr: 1, rand: 1 },
  ];
  return (
    <div className="space-y-2">
      <div className="text-xs text-slate-600 dark:text-slate-300">
        ROC Curve comparing a trained classifier (<strong>AUC = 0.89</strong>) vs random guessing (<strong>AUC = 0.50</strong>).
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="fpr" type="number" domain={[0, 1]} label={{ value: 'False Positive Rate', position: 'insideBottom', offset: -2, fontSize: 10 }} tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 1]} label={{ value: 'TPR', angle: -90, position: 'insideLeft', fontSize: 10 }} tick={{ fontSize: 10 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <ReferenceLine segment={[{ x: 0, y: 0 }, { x: 1, y: 1 }]} stroke="#94a3b8" strokeDasharray="4 4" />
            <Area type="monotone" dataKey="tpr" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2.5} name="Model TPR (AUC 0.89)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const SvmMarginSVG: React.FC = () => (
  <svg viewBox="0 0 560 190" className="w-full h-auto max-h-56">
    {/* Margin band */}
    <polygon points="180,180 340,10 400,10 240,180" fill="#6366f1" fillOpacity="0.1" />
    {/* Hyperplane */}
    <line x1="210" y1="180" x2="370" y2="10" stroke="#6366f1" strokeWidth="2.8" />
    {/* Margin lines */}
    <line x1="180" y1="180" x2="340" y2="10" stroke="#3b82f6" strokeWidth="1.5" strokeDasharray="5 3" />
    <line x1="240" y1="180" x2="400" y2="10" stroke="#10b981" strokeWidth="1.5" strokeDasharray="5 3" />

    {/* Negative class left */}
    {[[120, 60], [150, 100], [95, 130], [175, 145], [225, 92]].map(([x, y], i) => (
      <circle key={`n-${i}`} cx={x} cy={y} r="7" fill="#3b82f6" stroke={i === 4 ? '#f59e0b' : 'none'} strokeWidth="2.5" />
    ))}
    {/* Positive class right */}
    {[[360, 75], [405, 50], [430, 115], [385, 145], [322, 92]].map(([x, y], i) => (
      <circle key={`p-${i}`} cx={x} cy={y} r="7" fill="#10b981" stroke={i === 4 ? '#f59e0b' : 'none'} strokeWidth="2.5" />
    ))}
    <text x="115" y="34" fontSize="11" fontWeight="700" fill="#3b82f6">Class −1</text>
    <text x="415" y="34" fontSize="11" fontWeight="700" fill="#10b981">Class +1</text>
    <text x="410" y="168" fontSize="10.5" fontWeight="600" fill="#d97706">Gold ring = Support Vectors</text>
    <text x="292" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#6366f1">Max Margin = 2 / ‖w‖</text>
  </svg>
);

export const BayesTheoremSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Prior P(H)', sub: 'Initial belief', color: '#3b82f6' },
      { label: 'Likelihood P(E|H)', sub: 'Evidence fit', color: '#8b5cf6' },
      { label: 'Normalize P(E)', sub: 'Total evidence', color: '#f59e0b' },
      { label: 'Posterior P(H|E)', sub: 'Updated belief', color: '#10b981' },
    ]}
  />
);

export const KnnNeighborsSVG: React.FC = () => (
  <svg viewBox="0 0 500 185" className="w-full h-auto max-h-52">
    <circle cx="250" cy="92" r="68" fill="#6366f1" fillOpacity="0.1" stroke="#6366f1" strokeWidth="1.8" strokeDasharray="5 3" />
    {/* Nearest k=5 */}
    {[[216, 68, '#10b981'], [274, 58, '#10b981'], [286, 118, '#10b981'], [212, 114, '#3b82f6'], [248, 146, '#3b82f6']].map(([x, y, c], i) => (
      <g key={i}>
        <line x1="250" y1="92" x2={x as number} y2={y as number} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx={x as number} cy={y as number} r="7" fill={c as string} />
      </g>
    ))}
    {/* Far outside points */}
    {[[80, 48, '#3b82f6'], [110, 142, '#3b82f6'], [400, 44, '#10b981'], [415, 134, '#3b82f6']].map(([x, y, c], i) => (
      <circle key={`o-${i}`} cx={x as number} cy={y as number} r="6" fill={c as string} opacity="0.55" />
    ))}
    {/* Query point */}
    <circle cx="250" cy="92" r="9" fill="#f59e0b" stroke="#fff" strokeWidth="2" />
    <text x="250" y="96" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f172a">?</text>
    <text x="250" y="176" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
      k = 5 nearest neighbors → 3 Green vs 2 Blue → Predict Green!
    </text>
  </svg>
);

export const DecisionTreeSVG: React.FC = () => (
  <svg viewBox="0 0 600 185" className="w-full h-auto max-h-52">
    {/* Root */}
    <rect x="215" y="10" width="170" height="40" rx="10" fill="#6366f1" fillOpacity="0.18" stroke="#6366f1" strokeWidth="2" />
    <text x="300" y="29" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">Age ≤ 35?</text>
    <text x="300" y="43" textAnchor="middle" fontSize="9.5" className="fill-slate-500">Gini = 0.48</text>

    <line x1="255" y1="50" x2="155" y2="86" stroke="#64748b" strokeWidth="2" />
    <line x1="345" y1="50" x2="445" y2="86" stroke="#64748b" strokeWidth="2" />
    <text x="190" y="64" fontSize="10" fontWeight="700" fill="#10b981">Yes</text>
    <text x="405" y="64" fontSize="10" fontWeight="700" fill="#f43f5e">No</text>

    {/* Level 2 Left */}
    <rect x="75" y="86" width="160" height="38" rx="10" fill="#3b82f6" fillOpacity="0.16" stroke="#3b82f6" strokeWidth="2" />
    <text x="155" y="109" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">Income &gt; $50k?</text>

    {/* Leaf Right */}
    <rect x="375" y="86" width="140" height="38" rx="10" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2" />
    <text x="445" y="109" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">Leaf: Approve (88%)</text>

    <line x1="120" y1="124" x2="88" y2="148" stroke="#64748b" strokeWidth="1.8" />
    <line x1="190" y1="124" x2="222" y2="148" stroke="#64748b" strokeWidth="1.8" />
    <rect x="26" y="148" width="122" height="28" rx="8" fill="#f43f5e" fillOpacity="0.18" stroke="#f43f5e" strokeWidth="1.8" />
    <text x="87" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#e11d48">Deny (Gini 0.08)</text>
    <rect x="166" y="148" width="122" height="28" rx="8" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.8" />
    <text x="227" y="166" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#059669">Approve (Gini 0.05)</text>
  </svg>
);

export const PcaProjectionSVG: React.FC = () => (
  <svg viewBox="0 0 560 185" className="w-full h-auto max-h-52">
    <line x1="60" y1="155" x2="500" y2="155" stroke="#94a3b8" strokeWidth="1.2" />
    <line x1="60" y1="20" x2="60" y2="155" stroke="#94a3b8" strokeWidth="1.2" />
    {/* PC1 axis (max variance) */}
    <line x1="95" y1="142" x2="465" y2="32" stroke="#10b981" strokeWidth="2.8" />
    <text x="445" y="24" fontSize="11" fontWeight="700" fill="#10b981">PC1 (86% variance)</text>
    {/* PC2 axis */}
    <line x1="255" y1="45" x2="305" y2="135" stroke="#8b5cf6" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="312" y="142" fontSize="10" fontWeight="700" fill="#8b5cf6">PC2</text>
    {/* Data points projected onto PC1 */}
    {[
      [130, 120, 140, 128], [185, 96, 195, 112], [235, 108, 232, 101],
      [295, 68, 302, 80], [348, 82, 344, 68], [412, 36, 418, 46],
    ].map(([x, y, px, py], i) => (
      <g key={i}>
        <line x1={x} y1={y} x2={px} y2={py} stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx={x} cy={y} r="5.5" fill="#3b82f6" />
        <circle cx={px} cy={py} r="4" fill="#10b981" />
      </g>
    ))}
    <text x="280" y="176" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
      Projects correlated 2D blue points onto orthogonal PC1 axis minimizing squared projection error
    </text>
  </svg>
);

export const DendrogramSVG: React.FC = () => (
  <svg viewBox="0 0 560 175" className="w-full h-auto max-h-48">
    {/* Cut line */}
    <line x1="40" y1="68" x2="520" y2="68" stroke="#f43f5e" strokeWidth="1.8" strokeDasharray="6 4" />
    <text x="488" y="60" fontSize="10" fontWeight="700" fill="#f43f5e">Cut → 2 Clusters</text>

    {/* Leaves */}
    {[100, 180, 260, 360, 440].map((x, i) => (
      <text key={i} x={x} y="160" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">
        P{i + 1}
      </text>
    ))}
    {/* Branches */}
    <polyline points="100,142 100,108 180,108 180,142" fill="none" stroke="#3b82f6" strokeWidth="2.4" />
    <polyline points="140,108 140,80 260,80 260,142" fill="none" stroke="#3b82f6" strokeWidth="2.4" />
    <polyline points="360,142 360,96 440,96 440,142" fill="none" stroke="#10b981" strokeWidth="2.4" />
    <polyline points="200,80 200,28 400,28 400,96" fill="none" stroke="#8b5cf6" strokeWidth="2.4" />
  </svg>
);

export const DbscanDensitySVG: React.FC = () => (
  <svg viewBox="0 0 560 175" className="w-full h-auto max-h-48">
    {/* Epsilon circle */}
    <circle cx="170" cy="88" r="46" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="1.8" strokeDasharray="4 3" />
    <text x="170" y="34" textAnchor="middle" fontSize="10" fontWeight="700" fill="#10b981">Radius ε (≥ minPts)</text>
    {/* Core points */}
    {[[152, 82], [170, 88], [186, 74], [176, 106], [198, 96]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="7" fill="#10b981" />
    ))}
    {/* Border point */}
    <circle cx="215" cy="118" r="7" fill="#f59e0b" />
    {/* Noise points */}
    <circle cx="350" cy="52" r="7" fill="#f43f5e" />
    <circle cx="420" cy="128" r="7" fill="#f43f5e" />

    {/* Legend */}
    <circle cx="320" cy="160" r="5" fill="#10b981" />
    <text x="330" y="164" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">Core</text>
    <circle cx="380" cy="160" r="5" fill="#f59e0b" />
    <text x="390" y="164" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">Border</text>
    <circle cx="450" cy="160" r="5" fill="#f43f5e" />
    <text x="460" y="164" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">Noise / Outlier</text>
  </svg>
);

export const SilhouettePlotSVG: React.FC = () => {
  const [k, setK] = useState(3);
  const score = k === 3 ? 0.72 : k === 2 ? 0.56 : 0.44;
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 dark:text-slate-300">
        <span>Test clusters <strong>k = {k}</strong> → Avg Silhouette Score = <strong className={k === 3 ? 'text-emerald-500' : 'text-amber-500'}>{score}</strong></span>
        <input type="range" min="2" max="4" step="1" value={k} onChange={(e) => setK(Number(e.target.value))} className="w-32 accent-emerald-500" />
      </div>
      <svg viewBox="0 0 560 118" className="w-full h-auto max-h-36">
        <line x1="60" y1="90" x2="500" y2="90" stroke="#94a3b8" strokeWidth="1.5" />
        <line x1="280" y1="15" x2="280" y2="90" stroke="#64748b" strokeWidth="1" />
        {[-1, 0, 0.5, 1].map((v) => {
          const x = 60 + ((v + 1) / 2) * 440;
          return <text key={v} x={x} y="108" textAnchor="middle" fontSize="10" className="fill-slate-500">{v}</text>;
        })}
        <rect x="280" y="18" width={score * 220} height="22" rx="4" fill="#10b981" fillOpacity="0.7" />
        <rect x="280" y="46" width={(score - 0.1) * 220} height="22" rx="4" fill="#3b82f6" fillOpacity="0.7" />
        <text x={288 + score * 220} y="33" fontSize="10" fontWeight="700" fill="#10b981">Cluster avg: {score}</text>
      </svg>
    </div>
  );
};

export const AnomalyDetectionSVG: React.FC = () => (
  <Boxes
    steps={[
      { label: 'Normal Cluster', sub: 'Dense high-prob region', color: '#3b82f6' },
      { label: 'Isolation / LOF', sub: 'Short path / low density', color: '#8b5cf6' },
      { label: 'Anomaly Score', sub: 'Threshold flag', color: '#f59e0b' },
      { label: 'Alert / Quarantine', sub: 'Fraud / defect caught', color: '#f43f5e' },
    ]}
  />
);
