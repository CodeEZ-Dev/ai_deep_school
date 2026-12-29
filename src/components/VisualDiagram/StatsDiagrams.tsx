import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
  Cell,
} from 'recharts';

const TOOLTIP_STYLE = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '12px',
};

// ---------- Exact Mathematical Helpers ----------

function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax));
  return sign * y;
}

function normalPdf(x: number, mu = 0, sigma = 1): number {
  return (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - mu) / sigma, 2));
}

function normalCdf(x: number, mu = 0, sigma = 1): number {
  return 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));
}

function factorial(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return factorial(n) / (factorial(k) * factorial(n - k));
}

function logGamma(z: number): number {
  const p = [
    676.5203681218851, -1259.1392167224028, 771.32342877765313,
    -176.61502916214059, 12.507343278686905, -0.13857109526572012,
    9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  let x = 0.99999999999980993;
  const t = z - 1;
  for (let i = 0; i < p.length; i++) x += p[i] / (t + i + 1);
  const w = t + p.length - 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (t + 0.5) * Math.log(w) - w + Math.log(x);
}

function studentTPdf(t: number, df: number): number {
  const coeff = Math.exp(logGamma((df + 1) / 2) - logGamma(df / 2)) / Math.sqrt(df * Math.PI);
  return coeff * Math.pow(1 + (t * t) / df, -(df + 1) / 2);
}

function chiSquarePdf(x: number, df: number): number {
  if (x <= 0) return 0;
  const half = df / 2;
  const logVal = (half - 1) * Math.log(x) - x / 2 - half * Math.log(2) - logGamma(half);
  return Math.exp(logVal);
}

function betaShape(x: number, a: number, b: number): number {
  const logVal = (a - 1) * Math.log(x) + (b - 1) * Math.log(1 - x) + logGamma(a + b) - logGamma(a) - logGamma(b);
  return Math.exp(logVal);
}

// ---------- Shared Tiny Controls ----------

const TabPill: React.FC<{ active: boolean; label: string; onClick: () => void }> = ({ active, label, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
      active
        ? 'bg-brand-600 text-white shadow-sm'
        : 'bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300/70 dark:hover:bg-slate-700'
    }`}
  >
    {label}
  </button>
);

// ---------- Section 20: Introduction to Statistics ----------

export const PopulationSampleSVG: React.FC = () => (
  <svg viewBox="0 0 640 190" className="w-full h-auto max-h-56">
    <defs>
      <marker id="stArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    {/* Population */}
    <circle cx="115" cy="95" r="72" fill="#3b82f6" fillOpacity="0.14" stroke="#3b82f6" strokeWidth="2.5" />
    <text x="115" y="66" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3b82f6">Population</text>
    <text x="115" y="88" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Size: N (all items)</text>
    <text x="115" y="106" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">Parameters: μ, σ, p</text>
    <text x="115" y="126" textAnchor="middle" fontSize="10" className="fill-slate-500">Usually unknown</text>

    {/* Random Sampling Arrow */}
    <path d="M 192 70 Q 320 26 446 70" fill="none" stroke="#10b981" strokeWidth="2.2" markerEnd="url(#stArrow)" />
    <rect x="242" y="28" width="156" height="24" rx="12" fill="#10b981" fillOpacity="0.16" stroke="#10b981" strokeWidth="1.2" />
    <text x="320" y="44" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">Random Sampling</text>

    {/* Sample */}
    <circle cx="525" cy="95" r="56" fill="#8b5cf6" fillOpacity="0.16" stroke="#8b5cf6" strokeWidth="2.5" />
    <text x="525" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="#8b5cf6">Sample</text>
    <text x="525" y="94" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Size: n (subset)</text>
    <text x="525" y="112" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">Stats: x̄, s, p̂</text>

    {/* Statistical Inference Arrow */}
    <path d="M 465 128 Q 320 174 176 128" fill="none" stroke="#f59e0b" strokeWidth="2.2" strokeDasharray="5 3" markerEnd="url(#stArrow)" />
    <rect x="232" y="142" width="176" height="24" rx="12" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="1.2" />
    <text x="320" y="158" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">Inference (CI &amp; Tests)</text>
  </svg>
);

export const StatsOverviewSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <rect x="18" y="20" width="180" height="122" rx="14" fill="#3b82f6" fillOpacity="0.12" stroke="#3b82f6" strokeWidth="2" />
    <text x="108" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3b82f6">1. Collect &amp; Measure</text>
    <text x="108" y="70" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Population vs Sample</text>
    <text x="108" y="90" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Variables &amp; Scales</text>
    <text x="108" y="110" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Avoid Sampling Bias</text>

    <rect x="230" y="20" width="180" height="122" rx="14" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="2" />
    <text x="320" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#10b981">2. Descriptive Stats</text>
    <text x="320" y="70" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Mean, Median, Mode</text>
    <text x="320" y="90" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Variance, Std Dev, IQR</text>
    <text x="320" y="110" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Histograms &amp; Box Plots</text>

    <rect x="442" y="20" width="180" height="122" rx="14" fill="#8b5cf6" fillOpacity="0.12" stroke="#8b5cf6" strokeWidth="2" />
    <text x="532" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#8b5cf6">3. Inferential Stats</text>
    <text x="532" y="70" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Confidence Intervals</text>
    <text x="532" y="90" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Hypothesis Tests (p-val)</text>
    <text x="532" y="110" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">Z / t / χ² / ANOVA</text>

    <line x1="198" y1="81" x2="228" y2="81" stroke="#64748b" strokeWidth="2" />
    <polygon points="223,76 231,81 223,86" fill="#64748b" />
    <line x1="410" y1="81" x2="440" y2="81" stroke="#64748b" strokeWidth="2" />
    <polygon points="435,76 443,81 435,86" fill="#64748b" />
  </svg>
);

export const CentralTendencyChart: React.FC = () => {
  const [shape, setShape] = useState<'symmetric' | 'right' | 'left'>('right');

  const { data, modeX, medianX, meanX, note } = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    if (shape === 'symmetric') {
      for (let i = 0; i <= 40; i++) {
        const u = 0.02 + (i / 40) * 0.96;
        pts.push({ x: Number((u * 100).toFixed(0)), y: Number(betaShape(u, 5, 5).toFixed(3)) });
      }
      return { data: pts, modeX: 50, medianX: 50, meanX: 50, note: 'Symmetric: Mean = Median = Mode = 50' };
    }
    if (shape === 'right') {
      for (let i = 0; i <= 40; i++) {
        const u = 0.02 + (i / 40) * 0.96;
        pts.push({ x: Number((u * 100).toFixed(0)), y: Number(betaShape(u, 2.2, 6).toFixed(3)) });
      }
      return { data: pts, modeX: 19, medianX: 25, meanX: 27, note: 'Right-Skewed: Mode < Median < Mean (tail pulls mean right!)' };
    }
    for (let i = 0; i <= 40; i++) {
      const u = 0.02 + (i / 40) * 0.96;
      pts.push({ x: Number((u * 100).toFixed(0)), y: Number(betaShape(u, 6, 2.2).toFixed(3)) });
    }
    return { data: pts, modeX: 81, medianX: 75, meanX: 73, note: 'Left-Skewed: Mean < Median < Mode (tail pulls mean left!)' };
  }, [shape]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <TabPill active={shape === 'symmetric'} label="Symmetric" onClick={() => setShape('symmetric')} />
          <TabPill active={shape === 'right'} label="Right-Skewed" onClick={() => setShape('right')} />
          <TabPill active={shape === 'left'} label="Left-Skewed" onClick={() => setShape('left')} />
        </div>
        <span className="font-semibold text-slate-600 dark:text-slate-300">{note}</span>
      </div>
      <div className="h-60 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="y" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={2.5} name="Density" />
            {shape === 'symmetric' ? (
              <ReferenceLine x={50} stroke="#10b981" strokeWidth={2.5} label={{ value: 'Mean = Median = Mode', position: 'top', fill: '#10b981', fontSize: 10 }} />
            ) : (
              <>
                <ReferenceLine x={modeX} stroke="#10b981" strokeWidth={2} label={{ value: 'Mode', position: 'top', fill: '#10b981', fontSize: 10 }} />
                <ReferenceLine x={medianX} stroke="#f59e0b" strokeWidth={2} strokeDasharray="4 2" label={{ value: 'Median', position: 'insideTopRight', fill: '#f59e0b', fontSize: 10 }} />
                <ReferenceLine x={meanX} stroke="#f43f5e" strokeWidth={2} strokeDasharray="2 2" label={{ value: 'Mean', position: 'insideTopLeft', fill: '#f43f5e', fontSize: 10 }} />
              </>
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const SpreadVarianceChart: React.FC = () => {
  const [sigma, setSigma] = useState(1);
  const data = useMemo(() => {
    const pts = [];
    for (let x = -4; x <= 4.01; x += 0.2) {
      const y = normalPdf(x, 0, sigma);
      const lowY = normalPdf(x, 0, 0.7);
      pts.push({ x: Number(x.toFixed(1)), current: Number(y.toFixed(4)), ref: Number(lowY.toFixed(4)) });
    }
    return pts;
  }, [sigma]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
        <span>
          Spread <strong>σ = {sigma.toFixed(1)}</strong> · Variance <strong>σ² = {(sigma * sigma).toFixed(2)}</strong>
        </span>
        <input
          type="range"
          min="0.6"
          max="2.2"
          step="0.2"
          value={sigma}
          onChange={(e) => setSigma(Number(e.target.value))}
          className="w-40 accent-emerald-500"
        />
      </div>
      <div className="h-60 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 0.65]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Area type="monotone" dataKey="ref" stroke="#94a3b8" fill="#94a3b8" fillOpacity={0.08} strokeDasharray="4 4" strokeWidth={1.5} name="Tight (σ=0.7)" />
            <Area type="monotone" dataKey="current" stroke="#10b981" fill="#10b981" fillOpacity={0.2} strokeWidth={2.5} name={`Current (σ=${sigma.toFixed(1)})`} />
            <ReferenceLine x={Number((-sigma).toFixed(1))} stroke="#3b82f6" strokeDasharray="3 3" label={{ value: '-1σ', fill: '#3b82f6', fontSize: 10 }} />
            <ReferenceLine x={Number(sigma.toFixed(1))} stroke="#3b82f6" strokeDasharray="3 3" label={{ value: '+1σ', fill: '#3b82f6', fontSize: 10 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 py-1.5 font-semibold text-emerald-700 dark:text-emerald-300">±1σ: 68.3%</div>
        <div className="rounded-lg bg-blue-500/10 border border-blue-500/30 py-1.5 font-semibold text-blue-700 dark:text-blue-300">±2σ: 95.4%</div>
        <div className="rounded-lg bg-violet-500/10 border border-violet-500/30 py-1.5 font-semibold text-violet-700 dark:text-violet-300">±3σ: 99.7%</div>
      </div>
    </div>
  );
};

export const BesselCorrectionSVG: React.FC = () => (
  <svg viewBox="0 0 640 175" className="w-full h-auto max-h-52">
    <line x1="40" y1="95" x2="600" y2="95" stroke="#94a3b8" strokeWidth="2" />
    {/* True pop mean mu */}
    <line x1="300" y1="30" x2="300" y2="128" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 3" />
    <text x="300" y="22" textAnchor="middle" fontSize="11" fontWeight="700" fill="#10b981">True Population μ</text>
    {/* Sample mean xbar */}
    <line x1="425" y1="45" x2="425" y2="128" stroke="#f59e0b" strokeWidth="2.5" />
    <text x="425" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">Sample Mean x̄</text>
    {/* Sample points hugging xbar */}
    {[385, 410, 428, 446, 462].map((cx, i) => (
      <circle key={i} cx={cx} cy="95" r="7" fill="#6366f1" />
    ))}
    {/* Bracket comparing distance */}
    <line x1="300" y1="120" x2="425" y2="120" stroke="#f43f5e" strokeWidth="2" />
    <text x="362" y="138" textAnchor="middle" fontSize="10" fontWeight="600" fill="#f43f5e">Gap = downward bias σ²/n</text>
    <rect x="62" y="148" width="516" height="22" rx="6" fill="#6366f1" fillOpacity="0.12" />
    <text x="320" y="163" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">
      Sample points cluster tighter around x̄ than μ → divide by (n − 1) to make E[s²] = σ² unbiased!
    </text>
  </svg>
);

export const VariableTypesSVG: React.FC = () => (
  <svg viewBox="0 0 640 205" className="w-full h-auto max-h-56">
    {/* Root */}
    <rect x="235" y="10" width="170" height="36" rx="10" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
    <text x="320" y="33" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">Statistical Variables</text>
    <line x1="270" y1="46" x2="165" y2="78" stroke="#64748b" strokeWidth="2" />
    <line x1="370" y1="46" x2="475" y2="78" stroke="#64748b" strokeWidth="2" />

    {/* Qualitative */}
    <rect x="75" y="78" width="180" height="34" rx="10" fill="#f59e0b" fillOpacity="0.18" stroke="#f59e0b" strokeWidth="2" />
    <text x="165" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d97706">Qualitative (Categorical)</text>
    <line x1="125" y1="112" x2="88" y2="140" stroke="#64748b" strokeWidth="1.6" />
    <line x1="205" y1="112" x2="242" y2="140" stroke="#64748b" strokeWidth="1.6" />
    <rect x="20" y="140" width="136" height="52" rx="10" fill="#f59e0b" fillOpacity="0.09" stroke="#f59e0b" strokeWidth="1.5" />
    <text x="88" y="160" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Nominal</text>
    <text x="88" y="178" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">City, Color, Blood Type</text>
    <rect x="174" y="140" width="136" height="52" rx="10" fill="#f59e0b" fillOpacity="0.09" stroke="#f59e0b" strokeWidth="1.5" />
    <text x="242" y="160" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Ordinal</text>
    <text x="242" y="178" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Low / Med / High, Rank</text>

    {/* Quantitative */}
    <rect x="385" y="78" width="180" height="34" rx="10" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="2" />
    <text x="475" y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">Quantitative (Numeric)</text>
    <line x1="435" y1="112" x2="398" y2="140" stroke="#64748b" strokeWidth="1.6" />
    <line x1="515" y1="112" x2="552" y2="140" stroke="#64748b" strokeWidth="1.6" />
    <rect x="330" y="140" width="136" height="52" rx="10" fill="#10b981" fillOpacity="0.09" stroke="#10b981" strokeWidth="1.5" />
    <text x="398" y="160" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Discrete</text>
    <text x="398" y="178" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Counts: 0, 1, 2, 3...</text>
    <rect x="484" y="140" width="136" height="52" rx="10" fill="#10b981" fillOpacity="0.09" stroke="#10b981" strokeWidth="1.5" />
    <text x="552" y="160" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Continuous</text>
    <text x="552" y="178" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Height, Temp, Time</text>
  </svg>
);

export const RandomVariableSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    <defs>
      <marker id="rvArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1" />
      </marker>
    </defs>
    <rect x="24" y="20" width="180" height="125" rx="16" fill="#3b82f6" fillOpacity="0.12" stroke="#3b82f6" strokeWidth="2" />
    <text x="114" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Sample Space Ω</text>
    <text x="114" y="70" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">HH (2 Heads)</text>
    <text x="114" y="96" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">HT, TH (1 Head)</text>
    <text x="114" y="122" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">TT (0 Heads)</text>

    <rect x="256" y="56" width="128" height="52" rx="26" fill="#6366f1" fillOpacity="0.18" stroke="#6366f1" strokeWidth="2" />
    <text x="320" y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6366f1">X(ω) = #Heads</text>
    <text x="320" y="96" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">Mapping Ω → ℝ</text>

    <line x1="204" y1="68" x2="254" y2="76" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />
    <line x1="204" y1="92" x2="254" y2="83" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />
    <line x1="204" y1="116" x2="254" y2="92" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />

    <line x1="384" y1="76" x2="436" y2="66" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />
    <line x1="384" y1="83" x2="436" y2="92" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />
    <line x1="384" y1="92" x2="436" y2="118" stroke="#6366f1" strokeWidth="1.8" markerEnd="url(#rvArrow)" />

    <rect x="438" y="20" width="178" height="125" rx="16" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="2" />
    <text x="527" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">Real Line ℝ &amp; Prob</text>
    <text x="527" y="70" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">X = 2 → P = 0.25</text>
    <text x="527" y="96" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">X = 1 → P = 0.50</text>
    <text x="527" y="122" textAnchor="middle" fontSize="11.5" className="fill-slate-800 dark:fill-slate-100">X = 0 → P = 0.25</text>
  </svg>
);

export const HistogramChart: React.FC = () => {
  const [preset, setPreset] = useState<'normal' | 'skew' | 'bimodal'>('normal');
  const data = useMemo(() => {
    const sets = {
      normal: [3, 8, 17, 29, 34, 28, 16, 7, 2],
      skew: [42, 33, 22, 14, 9, 6, 4, 2, 1],
      bimodal: [6, 26, 30, 11, 5, 13, 29, 24, 5],
    };
    return sets[preset].map((count, i) => ({ bin: `${i * 10}–${i * 10 + 10}`, count }));
  }, [preset]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <TabPill active={preset === 'normal'} label="Symmetric (Bell)" onClick={() => setPreset('normal')} />
        <TabPill active={preset === 'skew'} label="Right-Skewed (Income)" onClick={() => setPreset('skew')} />
        <TabPill active={preset === 'bimodal'} label="Bimodal (Two Peaks)" onClick={() => setPreset('bimodal')} />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <BarChart data={data} barCategoryGap="6%">
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="bin" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="count" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Frequency" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const BoxPlotSVG: React.FC = () => (
  <svg viewBox="0 0 640 190" className="w-full h-auto max-h-56">
    {/* Axis */}
    <line x1="40" y1="145" x2="600" y2="145" stroke="#94a3b8" strokeWidth="1.5" />
    {[0, 20, 40, 60, 80, 100].map((v) => {
      const x = 60 + v * 5;
      return (
        <g key={v}>
          <line x1={x} y1="142" x2={x} y2="150" stroke="#94a3b8" strokeWidth="1.5" />
          <text x={x} y="166" textAnchor="middle" fontSize="10" className="fill-slate-500">{v}</text>
        </g>
      );
    })}

    {/* Whisker line: Min=12 (120) -> Max non-outlier=70 (410) */}
    <line x1="120" y1="88" x2="410" y2="88" stroke="#64748b" strokeWidth="2.5" />
    {/* Lower cap (12) */}
    <line x1="120" y1="68" x2="120" y2="108" stroke="#64748b" strokeWidth="2.5" />
    {/* Upper cap (70) */}
    <line x1="410" y1="68" x2="410" y2="108" stroke="#64748b" strokeWidth="2.5" />

    {/* IQR Box Q1=28 (200) -> Q3=48 (300), IQR=20 */}
    <rect x="200" y="56" width="100" height="64" rx="6" fill="#6366f1" fillOpacity="0.22" stroke="#6366f1" strokeWidth="2.5" />
    {/* Median Q2=40 (260) */}
    <line x1="260" y1="56" x2="260" y2="120" stroke="#10b981" strokeWidth="3.5" />

    {/* IQR Brace */}
    <line x1="200" y1="36" x2="300" y2="36" stroke="#6366f1" strokeWidth="2" />
    <text x="250" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">IQR = 48 − 28 = 20</text>

    {/* Labels */}
    <text x="120" y="132" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">Min (12)</text>
    <text x="200" y="132" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Q1 (28)</text>
    <text x="260" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#10b981">Med (40)</text>
    <text x="308" y="132" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Q3 (48)</text>
    <text x="404" y="132" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">Max (70)</text>

    {/* Upper Outlier Fence: Q3 + 1.5×IQR = 48 + 30 = 78 -> pixel 450 */}
    <line x1="450" y1="48" x2="450" y2="124" stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 3" />
    <text x="450" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#d97706">Fence: 48+1.5×20 = 78</text>

    {/* Outliers at 88 (500) and 94 (530) */}
    <circle cx="500" cy="88" r="6" fill="#f43f5e" />
    <circle cx="530" cy="88" r="6" fill="#f43f5e" />
    <text x="515" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f43f5e">Outliers (88, 94)</text>
  </svg>
);

export const CorrelationScatterChart: React.FC = () => {
  const [mode, setMode] = useState<'pos' | 'zero' | 'neg'>('pos');
  const { pts, label, color } = useMemo(() => {
    if (mode === 'pos') {
      return {
        label: 'Strong Positive (r ≈ +0.94)',
        color: '#10b981',
        pts: [
          { x: 1, y: 1.5 }, { x: 2, y: 2.3 }, { x: 2.8, y: 3.1 }, { x: 3.5, y: 4.0 },
          { x: 4.4, y: 4.2 }, { x: 5.2, y: 5.6 }, { x: 6.1, y: 6.3 }, { x: 7.0, y: 7.1 },
          { x: 7.8, y: 7.5 }, { x: 8.8, y: 8.9 },
        ],
      };
    }
    if (mode === 'neg') {
      return {
        label: 'Strong Negative (r ≈ −0.93)',
        color: '#f43f5e',
        pts: [
          { x: 1, y: 8.8 }, { x: 2, y: 7.4 }, { x: 2.8, y: 7.0 }, { x: 3.5, y: 5.9 },
          { x: 4.4, y: 5.6 }, { x: 5.2, y: 4.2 }, { x: 6.1, y: 3.7 }, { x: 7.0, y: 2.5 },
          { x: 7.8, y: 2.1 }, { x: 8.8, y: 1.3 },
        ],
      };
    }
    return {
      label: 'No Linear Correlation (r ≈ 0.02)',
      color: '#f59e0b',
      pts: [
        { x: 1, y: 5.2 }, { x: 2, y: 2.1 }, { x: 2.8, y: 7.8 }, { x: 3.5, y: 4.0 },
        { x: 4.4, y: 8.1 }, { x: 5.2, y: 1.8 }, { x: 6.1, y: 6.5 }, { x: 7.0, y: 3.1 },
        { x: 7.8, y: 7.3 }, { x: 8.8, y: 4.4 },
      ],
    };
  }, [mode]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <TabPill active={mode === 'pos'} label="Positive (+r)" onClick={() => setMode('pos')} />
          <TabPill active={mode === 'zero'} label="Zero (0)" onClick={() => setMode('zero')} />
          <TabPill active={mode === 'neg'} label="Negative (−r)" onClick={() => setMode('neg')} />
        </div>
        <span className="font-semibold" style={{ color }}>{label}</span>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <ScatterChart>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis type="number" dataKey="x" domain={[0, 10]} name="X" tick={{ fontSize: 11 }} />
            <YAxis type="number" dataKey="y" domain={[0, 10]} name="Y" tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Scatter data={pts} fill={color} name="(X, Y)" />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ---------- Section 21: Probability ----------

export const ProbabilityScaleSVG: React.FC = () => (
  <svg viewBox="0 0 640 160" className="w-full h-auto max-h-48">
    <defs>
      <linearGradient id="probGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f43f5e" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#10b981" />
      </linearGradient>
    </defs>
    <rect x="60" y="62" width="520" height="14" rx="7" fill="url(#probGrad)" opacity="0.85" />
    {[
      { x: 60, v: '0.0', t: 'Impossible' },
      { x: 190, v: '0.25', t: 'Unlikely' },
      { x: 320, v: '0.50', t: 'Even Chance' },
      { x: 450, v: '0.75', t: 'Likely' },
      { x: 580, v: '1.0', t: 'Certain' },
    ].map((m) => (
      <g key={m.v}>
        <circle cx={m.x} cy="69" r="8" fill="#0f172a" stroke="#fff" strokeWidth="2.5" />
        <text x={m.x} y="48" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">{m.v}</text>
        <text x={m.x} y="100" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">{m.t}</text>
      </g>
    ))}
    <rect x="130" y="120" width="380" height="28" rx="10" fill="#6366f1" fillOpacity="0.12" stroke="#6366f1" strokeWidth="1.2" />
    <text x="320" y="138" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">
      Axioms: 0 ≤ P(A) ≤ 1  ·  P(Ω) = 1  ·  P(Aᶜ) = 1 − P(A)
    </text>
  </svg>
);

export const VennDisjointSVG: React.FC = () => (
  <svg viewBox="0 0 500 170" className="w-full h-auto max-h-48">
    <rect x="20" y="12" width="460" height="146" rx="14" fill="#64748b" fillOpacity="0.08" stroke="#94a3b8" strokeWidth="1.5" />
    <text x="38" y="34" fontSize="11" className="fill-slate-500">Sample Space Ω</text>
    <circle cx="155" cy="88" r="46" fill="#3b82f6" fillOpacity="0.22" stroke="#3b82f6" strokeWidth="2.5" />
    <circle cx="345" cy="88" r="46" fill="#f43f5e" fillOpacity="0.22" stroke="#f43f5e" strokeWidth="2.5" />
    <text x="155" y="92" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Event A</text>
    <text x="345" y="92" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Event B</text>
    <text x="250" y="86" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#f59e0b">NO OVERLAP</text>
    <text x="250" y="103" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-400">P(A ∩ B) = 0</text>
    <text x="250" y="146" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">P(A ∪ B) = P(A) + P(B)</text>
  </svg>
);

export const ProbabilityTreeSVG: React.FC = () => (
  <svg viewBox="0 0 650 185" className="w-full h-auto max-h-52">
    <circle cx="52" cy="92" r="14" fill="#6366f1" fillOpacity="0.2" stroke="#6366f1" strokeWidth="2" />
    <text x="52" y="96" textAnchor="middle" fontSize="10" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Start</text>

    {/* Level 1 */}
    <line x1="66" y1="86" x2="220" y2="48" stroke="#10b981" strokeWidth="2" />
    <line x1="66" y1="98" x2="220" y2="136" stroke="#f43f5e" strokeWidth="2" />
    <text x="135" y="56" fontSize="10.5" fontWeight="700" fill="#10b981">P(A)</text>
    <text x="135" y="132" fontSize="10.5" fontWeight="700" fill="#f43f5e">P(Aᶜ)</text>

    <rect x="220" y="34" width="60" height="28" rx="8" fill="#10b981" fillOpacity="0.18" stroke="#10b981" strokeWidth="1.8" />
    <text x="250" y="52" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">A</text>
    <rect x="220" y="122" width="60" height="28" rx="8" fill="#f43f5e" fillOpacity="0.18" stroke="#f43f5e" strokeWidth="1.8" />
    <text x="250" y="140" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">Aᶜ</text>

    {/* Level 2 */}
    <line x1="280" y1="42" x2="412" y2="24" stroke="#3b82f6" strokeWidth="1.8" />
    <line x1="280" y1="54" x2="412" y2="72" stroke="#94a3b8" strokeWidth="1.6" />
    <line x1="280" y1="130" x2="412" y2="112" stroke="#3b82f6" strokeWidth="1.8" />
    <line x1="280" y1="142" x2="412" y2="160" stroke="#94a3b8" strokeWidth="1.6" />

    <text x="342" y="25" fontSize="10" fill="#3b82f6" fontWeight="600">P(B|A)</text>
    <text x="342" y="72" fontSize="10" className="fill-slate-500">P(Bᶜ|A)</text>
    <text x="342" y="114" fontSize="10" fill="#3b82f6" fontWeight="600">P(B|Aᶜ)</text>
    <text x="342" y="162" fontSize="10" className="fill-slate-500">P(Bᶜ|Aᶜ)</text>

    {/* Path outcomes */}
    <text x="422" y="28" fontSize="10.5" fontWeight="700" fill="#10b981">P(A∩B) = P(A)·P(B|A)</text>
    <text x="422" y="76" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">P(A∩Bᶜ) = P(A)·P(Bᶜ|A)</text>
    <text x="422" y="116" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">P(Aᶜ∩B) = P(Aᶜ)·P(B|Aᶜ)</text>
    <text x="422" y="164" fontSize="10.5" className="fill-slate-600 dark:fill-slate-300">P(Aᶜ∩Bᶜ) = P(Aᶜ)·P(Bᶜ|Aᶜ)</text>
  </svg>
);

// ---------- Section 22: Probability Distributions ----------

export const DiscreteVsContinuousSVG: React.FC = () => (
  <svg viewBox="0 0 640 175" className="w-full h-auto max-h-52">
    {/* Discrete Left */}
    <rect x="20" y="14" width="280" height="148" rx="14" fill="#3b82f6" fillOpacity="0.08" stroke="#3b82f6" strokeWidth="1.8" />
    <text x="160" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Discrete (PMF — Bars)</text>
    {[
      { x: 65, h: 30, l: '1' },
      { x: 108, h: 58, l: '2' },
      { x: 151, h: 82, l: '3' },
      { x: 194, h: 52, l: '4' },
      { x: 237, h: 24, l: '5' },
    ].map((b) => (
      <g key={b.l}>
        <rect x={b.x} y={130 - b.h} width="26" height={b.h} rx="4" fill="#3b82f6" fillOpacity="0.7" />
        <text x={b.x + 13} y="145" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">{b.l}</text>
      </g>
    ))}
    <text x="160" y="156" textAnchor="middle" fontSize="9.5" className="fill-slate-500">Countable: P(X = k) &gt; 0</text>

    {/* Continuous Right */}
    <rect x="340" y="14" width="280" height="148" rx="14" fill="#10b981" fillOpacity="0.08" stroke="#10b981" strokeWidth="1.8" />
    <text x="480" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">Continuous (PDF — Area)</text>
    <path d="M 365 130 C 405 130, 425 50, 480 50 C 535 50, 555 130, 595 130 Z" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2.5" />
    <path d="M 455 130 L 455 62 C 470 50, 490 50, 505 62 L 505 130 Z" fill="#10b981" fillOpacity="0.45" />
    <text x="480" y="145" textAnchor="middle" fontSize="10" fontWeight="700" fill="#059669">a ≤ X ≤ b</text>
    <text x="480" y="156" textAnchor="middle" fontSize="9.5" className="fill-slate-500">Area = P(a ≤ X ≤ b); P(X = x) = 0</text>
  </svg>
);

export const PdfCdfChart: React.FC = () => {
  const data = useMemo(() => {
    const pts = [];
    for (let x = -3.5; x <= 3.51; x += 0.25) {
      pts.push({
        x: Number(x.toFixed(2)),
        pdf: Number(normalPdf(x).toFixed(4)),
        cdf: Number(normalCdf(x).toFixed(4)),
      });
    }
    return pts;
  }, []);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="x" tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <Legend />
          <Line type="monotone" dataKey="pdf" stroke="#3b82f6" strokeWidth={2.5} dot={false} name="PDF f(x) (Height = density)" />
          <Line type="monotone" dataKey="cdf" stroke="#10b981" strokeWidth={2.5} dot={false} name="CDF F(x) = P(X ≤ x)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const BernoulliChart: React.FC = () => {
  const [p, setP] = useState(0.7);
  const data = [
    { outcome: 'Failure (X = 0)', prob: Number((1 - p).toFixed(2)) },
    { outcome: 'Success (X = 1)', prob: Number(p.toFixed(2)) },
  ];
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
        <span>p = <strong>{p.toFixed(2)}</strong> · E[X] = p = {p.toFixed(2)} · Var = p(1−p) = {(p * (1 - p)).toFixed(3)}</span>
        <input type="range" min="0.1" max="0.9" step="0.05" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-40 accent-brand-600" />
      </div>
      <div className="h-52 w-full">
        <ResponsiveContainer>
          <BarChart data={data} barSize={72}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="outcome" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="prob" radius={[8, 8, 0, 0]} name="Probability">
              <Cell fill="#f43f5e" />
              <Cell fill="#10b981" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const BinomialChart: React.FC = () => {
  const [n, setN] = useState(10);
  const [p, setP] = useState(0.5);
  const data = useMemo(
    () =>
      Array.from({ length: n + 1 }, (_, k) => ({
        k: String(k),
        pmf: Number((choose(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)).toFixed(4)),
      })),
    [n, p]
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
        <label className="flex items-center gap-2">n={n} <input type="range" min="4" max="16" value={n} onChange={(e) => setN(Number(e.target.value))} className="w-24 accent-blue-500" /></label>
        <label className="flex items-center gap-2">p={p.toFixed(2)} <input type="range" min="0.1" max="0.9" step="0.1" value={p} onChange={(e) => setP(Number(e.target.value))} className="w-24 accent-emerald-500" /></label>
        <span className="font-semibold">μ = {(n * p).toFixed(1)}</span>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="k" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="pmf" fill="#6366f1" radius={[5, 5, 0, 0]} name="P(X = k)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const PoissonChart: React.FC = () => {
  const [lambda, setLambda] = useState(4);
  const data = useMemo(
    () =>
      Array.from({ length: 15 }, (_, k) => ({
        k: String(k),
        pmf: Number(((Math.exp(-lambda) * Math.pow(lambda, k)) / factorial(k)).toFixed(4)),
      })),
    [lambda]
  );
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>Rate <strong>λ = {lambda}</strong> events/interval · Mean = Variance = {lambda}</span>
        <input type="range" min="1" max="9" step="1" value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-36 accent-violet-500" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="k" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Bar dataKey="pmf" fill="#8b5cf6" radius={[5, 5, 0, 0]} name="P(X = k)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const UniformDistChart: React.FC = () => {
  const data = [
    { x: 0, pdf: 0 }, { x: 2, pdf: 0 }, { x: 2.01, pdf: 0.25 },
    { x: 4, pdf: 0.25 }, { x: 6, pdf: 0.25 }, { x: 6.01, pdf: 0 }, { x: 8, pdf: 0 },
  ];
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="x" type="number" domain={[0, 8]} tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 0.35]} tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={TOOLTIP_STYLE} />
          <ReferenceLine y={0.25} stroke="#10b981" strokeDasharray="4 4" label={{ value: '1/(b−a)=0.25', fill: '#10b981', fontSize: 10 }} />
          <Area type="linear" dataKey="pdf" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.25} strokeWidth={2.5} name="Uniform[2,6]" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const StandardNormalChart: React.FC = () => {
  const [zCut, setZCut] = useState(1.0);
  const data = useMemo(() => {
    const pts = [];
    for (let z = -3.6; z <= 3.61; z += 0.2) {
      const y = Number(normalPdf(z).toFixed(4));
      pts.push({ z: Number(z.toFixed(1)), pdf: y, shaded: z <= zCut ? y : 0 });
    }
    return pts;
  }, [zCut]);
  const area = normalCdf(zCut) * 100;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>Z threshold = <strong>{zCut.toFixed(1)}</strong> → Cumulative <strong>Φ(z) = {area.toFixed(1)}%</strong></span>
        <input type="range" min="-2.5" max="2.5" step="0.1" value={zCut} onChange={(e) => setZCut(Number(e.target.value))} className="w-40 accent-brand-600" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="z" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 0.45]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="shaded" stroke="none" fill="#10b981" fillOpacity={0.35} name="Area ≤ z" />
            <Area type="monotone" dataKey="pdf" stroke="#6366f1" fill="none" strokeWidth={2.5} name="N(0,1)" />
            <ReferenceLine x={Number(zCut.toFixed(1))} stroke="#10b981" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const ExponentialDistChart: React.FC = () => {
  const [lambda, setLambda] = useState(1.0);
  const data = useMemo(() => {
    const pts = [];
    for (let x = 0; x <= 6.01; x += 0.25) {
      pts.push({ x: Number(x.toFixed(2)), pdf: Number((lambda * Math.exp(-lambda * x)).toFixed(4)) });
    }
    return pts;
  }, [lambda]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>Rate <strong>λ = {lambda.toFixed(1)}</strong> · Mean wait = <strong>{(1 / lambda).toFixed(2)}</strong></span>
        <input type="range" min="0.4" max="2.2" step="0.2" value={lambda} onChange={(e) => setLambda(Number(e.target.value))} className="w-36 accent-amber-500" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 2.3]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="pdf" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.22} strokeWidth={2.5} name="λ·e^(−λx)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CltDiagramChart: React.FC = () => {
  const [n, setN] = useState(30);
  const data = useMemo(() => {
    const pts = [];
    const se = 0.8 / Math.sqrt(n);
    for (let x = 0.1; x <= 3.0; x += 0.1) {
      const skewed = Math.exp(-x * 1.15);
      const meanCurve = normalPdf(x, 1.0, Math.max(se, 0.18)) * 0.45;
      pts.push({ x: Number(x.toFixed(1)), raw: Number(skewed.toFixed(3)), clt: Number(meanCurve.toFixed(3)) });
    }
    return pts;
  }, [n]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>Sample size <strong>n = {n}</strong> — Sample means converge to a Normal Bell Curve!</span>
        <input type="range" min="2" max="50" step="2" value={n} onChange={(e) => setN(Number(e.target.value))} className="w-36 accent-emerald-500" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Area type="monotone" dataKey="raw" stroke="#f43f5e" fill="#f43f5e" fillOpacity={0.14} strokeWidth={2} name="Skewed Population" />
            <Area type="monotone" dataKey="clt" stroke="#10b981" fill="#10b981" fillOpacity={0.25} strokeWidth={2.5} name={`Sample Means (n=${n})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ---------- Section 23: Inferential Statistics ----------

export const SamplingDistSVG: React.FC = () => (
  <svg viewBox="0 0 640 175" className="w-full h-auto max-h-52">
    <rect x="20" y="34" width="142" height="106" rx="14" fill="#3b82f6" fillOpacity="0.14" stroke="#3b82f6" strokeWidth="2" />
    <text x="91" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3b82f6">Population</text>
    <text x="91" y="88" textAnchor="middle" fontSize="11" className="fill-slate-700 dark:fill-slate-300">μ, σ (any shape)</text>

    {[48, 88, 128].map((y, i) => (
      <g key={i}>
        <line x1="162" y1="88" x2="218" y2={y} stroke="#64748b" strokeWidth="1.8" />
        <rect x="218" y={y - 16} width="150" height="32" rx="8" fill="#8b5cf6" fillOpacity="0.15" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="293" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-800 dark:fill-slate-100">
          Sample {i + 1} (n) → x̄{i + 1}
        </text>
        <line x1="368" y1={y} x2="424" y2="88" stroke="#64748b" strokeWidth="1.8" />
      </g>
    ))}

    <rect x="424" y="24" width="196" height="126" rx="14" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="2" />
    <text x="522" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10b981">Sampling Dist of x̄</text>
    <path d="M 448 118 C 478 118, 492 62, 522 62 C 552 62, 566 118, 596 118" fill="#10b981" fillOpacity="0.25" stroke="#10b981" strokeWidth="2.2" />
    <text x="522" y="138" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">SE = σ / √n</text>
  </svg>
);

export const ConfidenceIntervalSVG: React.FC = () => {
  const intervals = [
    [130, 290, true], [170, 330, true], [205, 365, true], [250, 410, true],
    [185, 345, true], [322, 482, false], [155, 315, true], [215, 375, true],
    [195, 355, true], [140, 300, true],
  ] as [number, number, boolean][];
  const muX = 270;
  return (
    <svg viewBox="0 0 620 190" className="w-full h-auto max-h-56">
      <line x1={muX} y1="16" x2={muX} y2="165" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="5 3" />
      <text x={muX} y="12" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6366f1">True Population Mean μ</text>
      {intervals.map(([x1, x2, hit], i) => {
        const y = 30 + i * 13.5;
        const color = hit ? '#10b981' : '#f43f5e';
        const mid = (x1 + x2) / 2;
        return (
          <g key={i}>
            <line x1={x1} y1={y} x2={x2} y2={y} stroke={color} strokeWidth="2.5" />
            <circle cx={mid} cy={y} r="3.5" fill={color} />
            {!hit && <text x={x2 + 12} y={y + 4} fontSize="9.5" fontWeight="700" fill="#f43f5e">Misses μ (5%)</text>}
          </g>
        );
      })}
      <text x="280" y="182" textAnchor="middle" fontSize="10.5" className="fill-slate-600 dark:fill-slate-400">
        Across repeated samples, ~95% of 95% CIs capture the true mean μ (9/10 shown above)
      </text>
    </svg>
  );
};

export const HypothesisWorkflowSVG: React.FC = () => {
  const steps = [
    { label: '1. H₀ & H₁', sub: 'Claim vs Effect', color: '#3b82f6' },
    { label: '2. Choose α', sub: 'Usually 0.05', color: '#8b5cf6' },
    { label: '3. Test Stat', sub: 'Z, t, χ², or F', color: '#06b6d4' },
    { label: '4. p-value', sub: 'Tail probability', color: '#f59e0b' },
    { label: '5. Decision', sub: 'p < α → Reject H₀', color: '#10b981' },
  ];
  return (
    <svg viewBox="0 0 800 108" className="w-full h-auto max-h-36">
      <defs>
        <marker id="hwArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
      </defs>
      {steps.map((s, i) => {
        const x = i * 158 + 14;
        return (
          <g key={s.label}>
            <rect x={x} y="18" width="132" height="68" rx="12" fill={s.color} fillOpacity="0.14" stroke={s.color} strokeWidth="2" />
            <text x={x + 66} y="47" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">{s.label}</text>
            <text x={x + 66} y="66" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">{s.sub}</text>
            {i < steps.length - 1 && (
              <line x1={x + 132} y1="52" x2={x + 154} y2="52" stroke="#64748b" strokeWidth="2" markerEnd="url(#hwArrow)" />
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const HypothesisRejectionChart: React.FC = () => {
  const [tail, setTail] = useState<'two' | 'right' | 'left'>('two');
  const data = useMemo(() => {
    const pts = [];
    for (let z = -3.6; z <= 3.61; z += 0.15) {
      const y = Number(normalPdf(z).toFixed(4));
      const inReject =
        (tail === 'two' && Math.abs(z) >= 1.96) ||
        (tail === 'right' && z >= 1.64) ||
        (tail === 'left' && z <= -1.64);
      pts.push({ z: Number(z.toFixed(2)), pdf: y, reject: inReject ? y : 0 });
    }
    return pts;
  }, [tail]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-1.5">
          <TabPill active={tail === 'two'} label="Two-Tailed (±1.96)" onClick={() => setTail('two')} />
          <TabPill active={tail === 'right'} label="Right-Tailed (+1.64)" onClick={() => setTail('right')} />
          <TabPill active={tail === 'left'} label="Left-Tailed (−1.64)" onClick={() => setTail('left')} />
        </div>
        <span className="font-semibold text-rose-500">Shaded = Rejection Region (α = 0.05)</span>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="z" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 0.45]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="pdf" stroke="#6366f1" fill="#6366f1" fillOpacity={0.12} strokeWidth={2.2} name="Null Dist H₀" />
            <Area type="monotone" dataKey="reject" stroke="none" fill="#f43f5e" fillOpacity={0.55} name="Reject H₀ (α)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const TypeErrorsMatrixSVG: React.FC = () => (
  <svg viewBox="0 0 600 185" className="w-full h-auto max-h-52">
    <text x="275" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-400">H₀ Actually TRUE</text>
    <text x="480" y="20" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-600 dark:fill-slate-400">H₀ Actually FALSE</text>

    <text x="86" y="72" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-600 dark:fill-slate-400">Fail to Reject H₀</text>
    <text x="86" y="142" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-600 dark:fill-slate-400">Reject H₀</text>

    {/* Top-Left: Correct */}
    <rect x="175" y="34" width="200" height="68" rx="12" fill="#10b981" fillOpacity="0.16" stroke="#10b981" strokeWidth="2" />
    <text x="275" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#059669">Correct Decision</text>
    <text x="275" y="83" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">True Negative (1 − α)</text>

    {/* Top-Right: Type II */}
    <rect x="385" y="34" width="195" height="68" rx="12" fill="#f59e0b" fillOpacity="0.16" stroke="#f59e0b" strokeWidth="2" />
    <text x="482" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d97706">Type II Error (β)</text>
    <text x="482" y="83" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">False Negative (Missed)</text>

    {/* Bottom-Left: Type I */}
    <rect x="175" y="110" width="200" height="68" rx="12" fill="#f43f5e" fillOpacity="0.16" stroke="#f43f5e" strokeWidth="2" />
    <text x="275" y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill="#e11d48">Type I Error (α)</text>
    <text x="275" y="159" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">False Positive (False Alarm)</text>

    {/* Bottom-Right: Power */}
    <rect x="385" y="110" width="195" height="68" rx="12" fill="#3b82f6" fillOpacity="0.16" stroke="#3b82f6" strokeWidth="2" />
    <text x="482" y="139" textAnchor="middle" fontSize="12" fontWeight="700" fill="#2563eb">Statistical Power</text>
    <text x="482" y="159" textAnchor="middle" fontSize="10.5" className="fill-slate-700 dark:fill-slate-300">True Positive (1 − β)</text>
  </svg>
);

export const TDistributionChart: React.FC = () => {
  const [df, setDf] = useState(3);
  const data = useMemo(() => {
    const pts = [];
    for (let t = -4; t <= 4.01; t += 0.25) {
      pts.push({
        t: Number(t.toFixed(2)),
        normal: Number(normalPdf(t).toFixed(4)),
        tDist: Number(studentTPdf(t, df).toFixed(4)),
      });
    }
    return pts;
  }, [df]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>Degrees of freedom <strong>df = {df}</strong> — Heavier tails than Normal when df is small!</span>
        <input type="range" min="1" max="30" step="1" value={df} onChange={(e) => setDf(Number(e.target.value))} className="w-36 accent-violet-500" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="t" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 0.45]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Legend />
            <Line type="monotone" dataKey="normal" stroke="#94a3b8" strokeDasharray="4 4" strokeWidth={2} dot={false} name="Normal N(0,1)" />
            <Line type="monotone" dataKey="tDist" stroke="#8b5cf6" strokeWidth={2.5} dot={false} name={`Student-t (df=${df})`} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const ChiSquareChart: React.FC = () => {
  const [df, setDf] = useState(4);
  const data = useMemo(() => {
    const pts = [];
    for (let x = 0.2; x <= 20; x += 0.5) {
      pts.push({ x: Number(x.toFixed(1)), pdf: Number(chiSquarePdf(x, df).toFixed(4)) });
    }
    return pts;
  }, [df]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span><strong>χ²(df = {df})</strong> — Strictly non-negative &amp; right-skewed</span>
        <input type="range" min="2" max="12" step="1" value={df} onChange={(e) => setDf(Number(e.target.value))} className="w-36 accent-cyan-500" />
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <Area type="monotone" dataKey="pdf" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.22} strokeWidth={2.5} name={`χ² PDF (df=${df})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const AnovaDiagramSVG: React.FC = () => (
  <svg viewBox="0 0 640 175" className="w-full h-auto max-h-52">
    {/* 3 groups */}
    {[
      { x: 100, color: '#3b82f6', label: 'Group A (x̄₁)' },
      { x: 240, color: '#10b981', label: 'Group B (x̄₂)' },
      { x: 380, color: '#8b5cf6', label: 'Group C (x̄₃)' },
    ].map((g) => (
      <g key={g.label}>
        <path
          d={`M ${g.x - 52} 125 C ${g.x - 28} 125, ${g.x - 18} 48, ${g.x} 48 C ${g.x + 18} 48, ${g.x + 28} 125, ${g.x + 52} 125`}
          fill={g.color}
          fillOpacity="0.2"
          stroke={g.color}
          strokeWidth="2.2"
        />
        <text x={g.x} y="144" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={g.color}>{g.label}</text>
      </g>
    ))}
    <line x1="100" y1="30" x2="380" y2="30" stroke="#f59e0b" strokeWidth="2" />
    <text x="240" y="22" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#d97706">Between-Group Variance (MSB)</text>

    {/* F-ratio box */}
    <rect x="462" y="42" width="160" height="90" rx="14" fill="#f59e0b" fillOpacity="0.14" stroke="#f59e0b" strokeWidth="2" />
    <text x="542" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#d97706">F-Statistic</text>
    <text x="542" y="92" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">F = MS Between</text>
    <line x1="485" y1="98" x2="599" y2="98" stroke="#64748b" strokeWidth="1.5" />
    <text x="542" y="116" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">MS Within</text>
  </svg>
);

// ---------- Section 24: Feature Engineering ----------

export const FeatureScalingChart: React.FC = () => {
  const [mode, setMode] = useState<'raw' | 'std' | 'minmax'>('std');
  const data = useMemo(() => {
    if (mode === 'raw') {
      return [
        { feature: 'Age (yrs)', value: 32 },
        { feature: 'Rooms', value: 4 },
        { feature: 'Income ($k)', value: 85 },
        { feature: 'Debt ($k)', value: 24 },
      ];
    }
    if (mode === 'std') {
      return [
        { feature: 'Age (z)', value: -0.25 },
        { feature: 'Rooms (z)', value: 0.45 },
        { feature: 'Income (z)', value: 1.32 },
        { feature: 'Debt (z)', value: -0.84 },
      ];
    }
    return [
      { feature: 'Age [0,1]', value: 0.34 },
      { feature: 'Rooms [0,1]', value: 0.6 },
      { feature: 'Income [0,1]', value: 0.85 },
      { feature: 'Debt [0,1]', value: 0.24 },
    ];
  }, [mode]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-1.5 text-xs">
        <TabPill active={mode === 'raw'} label="Raw Scale (Mismatched)" onClick={() => setMode('raw')} />
        <TabPill active={mode === 'std'} label="Standardized (μ=0, σ=1)" onClick={() => setMode('std')} />
        <TabPill active={mode === 'minmax'} label="Min-Max [0, 1]" onClick={() => setMode('minmax')} />
      </div>
      <div className="h-52 w-full">
        <ResponsiveContainer>
          <BarChart data={data} barSize={48}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="feature" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={TOOLTIP_STYLE} />
            <ReferenceLine y={0} stroke="#64748b" />
            <Bar dataKey="value" fill={mode === 'raw' ? '#f43f5e' : mode === 'std' ? '#6366f1' : '#10b981'} radius={[6, 6, 0, 0]} name="Feature Value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const CategoricalEncodingSVG: React.FC = () => (
  <svg viewBox="0 0 640 165" className="w-full h-auto max-h-48">
    {/* Input column */}
    <rect x="24" y="24" width="128" height="118" rx="10" fill="#f59e0b" fillOpacity="0.12" stroke="#f59e0b" strokeWidth="1.8" />
    <text x="88" y="46" textAnchor="middle" fontSize="11" fontWeight="700" fill="#d97706">Color (Raw)</text>
    <text x="88" y="72" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">Red</text>
    <text x="88" y="98" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">Blue</text>
    <text x="88" y="124" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">Green</text>

    {/* Arrow */}
    <line x1="158" y1="84" x2="212" y2="84" stroke="#64748b" strokeWidth="2.2" />
    <polygon points="207,79 215,84 207,89" fill="#64748b" />
    <text x="185" y="74" textAnchor="middle" fontSize="9.5" fontWeight="700" className="fill-slate-500">One-Hot</text>

    {/* One-Hot Matrix */}
    <rect x="220" y="24" width="234" height="118" rx="10" fill="#6366f1" fillOpacity="0.12" stroke="#6366f1" strokeWidth="1.8" />
    <text x="260" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6366f1">is_Red</text>
    <text x="336" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6366f1">is_Blue</text>
    <text x="412" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#6366f1">is_Green</text>
    {[
      ['1', '0', '0', 72],
      ['0', '1', '0', 98],
      ['0', '0', '1', 124],
    ].map(([a, b, c, y], i) => (
      <g key={i}>
        <text x="260" y={y as number} textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">{a}</text>
        <text x="336" y={y as number} textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">{b}</text>
        <text x="412" y={y as number} textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">{c}</text>
      </g>
    ))}

    {/* Ordinal Note */}
    <rect x="478" y="24" width="140" height="118" rx="10" fill="#10b981" fillOpacity="0.12" stroke="#10b981" strokeWidth="1.8" />
    <text x="548" y="46" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#10b981">Ordinal (If Ranked)</text>
    <text x="548" y="72" textAnchor="middle" fontSize="10.5" className="fill-slate-800 dark:fill-slate-100">Low → 0</text>
    <text x="548" y="98" textAnchor="middle" fontSize="10.5" className="fill-slate-800 dark:fill-slate-100">Med → 1</text>
    <text x="548" y="124" textAnchor="middle" fontSize="10.5" className="fill-slate-800 dark:fill-slate-100">High → 2</text>
  </svg>
);

export const FeatureSelectionSVG: React.FC = () => (
  <svg viewBox="0 0 640 160" className="w-full h-auto max-h-48">
    {[
      { x: 24, w: 120, label: 'All Features', sub: '100 columns', color: '#64748b' },
      { x: 174, w: 120, label: 'Filter Methods', sub: 'Var / Corr / MI', color: '#3b82f6' },
      { x: 324, w: 120, label: 'Wrapper (RFE)', sub: 'CV Subset Eval', color: '#8b5cf6' },
      { x: 474, w: 142, label: 'Embedded Select', sub: 'L1 Lasso / Trees', color: '#10b981' },
    ].map((s, i) => (
      <g key={s.label}>
        <rect x={s.x} y={24 + i * 10} width={s.w} height={112 - i * 20} rx="12" fill={s.color} fillOpacity="0.16" stroke={s.color} strokeWidth="2" />
        <text x={s.x + s.w / 2} y="76" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-slate-900 dark:fill-slate-100">{s.label}</text>
        <text x={s.x + s.w / 2} y="94" textAnchor="middle" fontSize="10" className="fill-slate-600 dark:fill-slate-400">{s.sub}</text>
        {i < 3 && (
          <line x1={s.x + s.w} y1="80" x2={s.x + s.w + 26} y2="80" stroke="#64748b" strokeWidth="2" />
        )}
      </g>
    ))}
  </svg>
);

// ---------- Section 25: Exploratory Data Analysis ----------

export const CorrelationHeatmapSVG: React.FC = () => {
  const labels = ['Price', 'SqFt', 'Rooms', 'Age'];
  const matrix = [
    [1.0, 0.89, 0.72, -0.42],
    [0.89, 1.0, 0.81, -0.31],
    [0.72, 0.81, 1.0, -0.25],
    [-0.42, -0.31, -0.25, 1.0],
  ];
  const colorFor = (v: number) => {
    if (v >= 0.8) return '#10b981';
    if (v >= 0.5) return '#34d399';
    if (v >= 0) return '#64748b';
    return '#f43f5e';
  };

  return (
    <svg viewBox="0 0 460 220" className="w-full h-auto max-h-60">
      {labels.map((l, idx) => (
        <g key={l}>
          <text x={145 + idx * 68} y="24" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">{l}</text>
          <text x="92" y={62 + idx * 42} textAnchor="end" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-300">{l}</text>
        </g>
      ))}
      {matrix.map((row, r) =>
        row.map((val, c) => (
          <g key={`${r}-${c}`}>
            <rect
              x={113 + c * 68}
              y={36 + r * 42}
              width="62"
              height="36"
              rx="6"
              fill={colorFor(val)}
              fillOpacity={0.18 + Math.abs(val) * 0.58}
            />
            <text
              x={144 + c * 68}
              y={59 + r * 42}
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="700"
              className="fill-slate-900 dark:fill-white"
            >
              {val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2)}
            </text>
          </g>
        ))
      )}
      <text x="240" y="212" textAnchor="middle" fontSize="10" className="fill-slate-500">
        Green = Positive correlation · Rose = Negative · Watch SqFt↔Rooms (0.81) for multicollinearity
      </text>
    </svg>
  );
};

export const EdaChartPickerSVG: React.FC = () => (
  <svg viewBox="0 0 640 185" className="w-full h-auto max-h-52">
    {[
      { x: 18, y: 18, t: '1 Numeric', c: 'Histogram / Box Plot', col: '#3b82f6' },
      { x: 224, y: 18, t: '1 Categorical', c: 'Bar Chart / Counts', col: '#8b5cf6' },
      { x: 430, y: 18, t: 'Time Series', c: 'Line Chart + Trend', col: '#06b6d4' },
      { x: 18, y: 102, t: '2 Numeric', c: 'Scatter Plot (+ r)', col: '#10b981' },
      { x: 224, y: 102, t: 'Num + Category', c: 'Grouped Box / Violin', col: '#f59e0b' },
      { x: 430, y: 102, t: 'Many Numeric', c: 'Pair Plot / Heatmap', col: '#f43f5e' },
    ].map((card) => (
      <g key={card.t}>
        <rect x={card.x} y={card.y} width="192" height="68" rx="12" fill={card.col} fillOpacity="0.14" stroke={card.col} strokeWidth="2" />
        <text x={card.x + 96} y={card.y + 28} textAnchor="middle" fontSize="12" fontWeight="700" fill={card.col}>{card.t}</text>
        <text x={card.x + 96} y={card.y + 49} textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">{card.c}</text>
      </g>
    ))}
  </svg>
);
