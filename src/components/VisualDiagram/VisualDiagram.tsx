import React, { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
} from 'recharts';
import type { DiagramKind } from '../../types/curriculum';
import {
  StatsOverviewSVG,
  PopulationSampleSVG,
  CentralTendencyChart,
  SpreadVarianceChart,
  BesselCorrectionSVG,
  VariableTypesSVG,
  RandomVariableSVG,
  HistogramChart,
  BoxPlotSVG,
  CorrelationScatterChart,
  ProbabilityScaleSVG,
  VennDisjointSVG,
  ProbabilityTreeSVG,
  DiscreteVsContinuousSVG,
  PdfCdfChart,
  BernoulliChart,
  BinomialChart,
  PoissonChart,
  UniformDistChart,
  StandardNormalChart,
  ExponentialDistChart,
  CltDiagramChart,
  SamplingDistSVG,
  ConfidenceIntervalSVG,
  HypothesisWorkflowSVG,
  HypothesisRejectionChart,
  TypeErrorsMatrixSVG,
  TDistributionChart,
  ChiSquareChart,
  AnovaDiagramSVG,
  FeatureScalingChart,
  CategoricalEncodingSVG,
  FeatureSelectionSVG,
  CorrelationHeatmapSVG,
  EdaChartPickerSVG,
} from './StatsDiagrams';
import {
  PythonFunctionsSVG,
  PythonModulesSVG,
  PythonFileIOSVG,
  PythonExceptionSVG,
  PythonAdvancedSVG,
  PythonPandasSVG,
  PythonSQLiteSVG,
  PythonLoggingSVG,
  PythonConcurrencySVG,
  PythonFlaskSVG,
  PythonStreamlitSVG,
  MlOverviewSVG,
  MlLifecycleSVG,
  RegularizationSVG,
  RocAucChart,
  SvmMarginSVG,
  BayesTheoremSVG,
  KnnNeighborsSVG,
  DecisionTreeSVG,
  PcaProjectionSVG,
  DendrogramSVG,
  DbscanDensitySVG,
  SilhouettePlotSVG,
  AnomalyDetectionSVG,
} from './PythonMLDiagrams';
import {
  DockerVsVmCompareSVG,
  GitBranchGraphSVG,
  TfidfBowSVG,
  WordEmbeddingsSVG,
  BackpropFlowSVG,
  BiRnnSVG,
  LoraAdapterSVG,
  ClaudeCodeArchSVG,
  InterviewRoleplaySVG,
  GenAiParadigmSVG,
  HuggingFaceFlowSVG,
  PromptEngFlowSVG,
  OpenSourceLlmSVG,
  PydanticSchemaSVG,
  McpArchitectureSVG,
  BertEncoderSVG,
  KnowledgeDistillationSVG,
  VitPatchesSVG,
  AudioLlmTtsSVG,
  SelfLearnRoadmapSVG,
  VectorDotProductSVG,
  MatrixMultiplySVG,
  MatrixTransposeSVG,
} from './AIDiagrams';

interface VisualDiagramProps {
  kind: DiagramKind;
  title: string;
  caption: string;
}

const CHART_TOOLTIP_STYLE = {
  backgroundColor: '#0f172a',
  border: '1px solid #334155',
  borderRadius: '10px',
  color: '#f8fafc',
  fontSize: '12px',
};

const NormalDistChart: React.FC = () => {
  const [sigma, setSigma] = useState(1);
  const data = useMemo(() => {
    const pts = [];
    for (let x = -4; x <= 4.01; x += 0.2) {
      const y =
        (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow(x / sigma, 2));
      pts.push({ x: Number(x.toFixed(1)), pdf: Number(y.toFixed(4)) });
    }
    return pts;
  }, [sigma]);

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-300">
        <span>Interactive Standard Deviation (σ = {sigma.toFixed(1)})</span>
        <input
          type="range"
          min="0.6"
          max="2.2"
          step="0.2"
          value={sigma}
          onChange={(e) => setSigma(Number(e.target.value))}
          className="w-40 accent-brand-600"
        />
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 0.75]} tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <ReferenceLine x={0} stroke="#10b981" strokeDasharray="4 4" label={{ value: 'μ=0', fill: '#10b981', fontSize: 11 }} />
            <Area type="monotone" dataKey="pdf" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2.5} name="PDF f(x)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const LinearRegressionChart: React.FC = () => {
  const [slope, setSlope] = useState(1.9);
  const scatter = [
    { x: 1, y: 2.8 },
    { x: 2, y: 4.9 },
    { x: 3, y: 6.4 },
    { x: 4, y: 9.2 },
    { x: 5, y: 10.6 },
    { x: 6, y: 12.1 },
    { x: 7, y: 14.8 },
  ];
  const mse =
    scatter.reduce((s, p) => s + Math.pow(p.y - (slope * p.x + 1), 2), 0) / scatter.length;
  const line = scatter.map((p) => ({ x: p.x, yHat: Number((slope * p.x + 1).toFixed(2)), y: p.y }));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
        <span>
          Adjust slope <strong>m = {slope.toFixed(1)}</strong> (c = 1.0) →{' '}
          <span className="font-semibold text-emerald-600 dark:text-emerald-400">MSE = {mse.toFixed(2)}</span>
        </span>
        <input
          type="range"
          min="0.5"
          max="3.2"
          step="0.1"
          value={slope}
          onChange={(e) => setSlope(Number(e.target.value))}
          className="w-40 accent-violet-600"
        />
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <LineChart data={line}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="x" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <Legend />
            <Line type="monotone" dataKey="y" stroke="#3b82f6" strokeWidth={0} dot={{ r: 5, fill: '#3b82f6' }} name="Actual y" />
            <Line type="monotone" dataKey="yHat" stroke="#10b981" strokeWidth={2.5} dot={false} name="Predicted ŷ = mx+1" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const GradientDescentChart: React.FC = () => {
  const data = useMemo(() => {
    const pts = [];
    for (let w = -4; w <= 4.01; w += 0.4) {
      pts.push({ w: Number(w.toFixed(1)), loss: Number((w * w).toFixed(2)) });
    }
    return pts;
  }, []);
  const steps = [-3.6, -2.16, -1.3, -0.78, -0.47, -0.28];
  return (
    <div className="space-y-2">
      <div className="text-xs text-slate-600 dark:text-slate-400">
        J(w) = w² with learning rate α = 0.2 — steps converge smoothly toward w* = 0: [{steps.join(' → ')}]
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer>
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
            <XAxis dataKey="w" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} />
            <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
            <ReferenceLine x={0} stroke="#10b981" label={{ value: 'Global Min', fill: '#10b981', fontSize: 11 }} />
            <Area type="monotone" dataKey="loss" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.18} strokeWidth={2.5} name="Loss J(w)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const SigmoidChart: React.FC = () => {
  const data = useMemo(() => {
    const pts = [];
    for (let z = -6; z <= 6.01; z += 0.4) {
      const s = 1 / (1 + Math.exp(-z));
      pts.push({ z: Number(z.toFixed(1)), sigmoid: Number(s.toFixed(4)) });
    }
    return pts;
  }, []);
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="z" tick={{ fontSize: 11 }} />
          <YAxis domain={[0, 1]} tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <ReferenceLine y={0.5} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'Threshold 0.5', fill: '#f59e0b', fontSize: 11 }} />
          <Line type="monotone" dataKey="sigmoid" stroke="#10b981" strokeWidth={2.5} dot={false} name="σ(z)" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const ActivationChart: React.FC = () => {
  const data = useMemo(() => {
    const pts = [];
    for (let z = -4; z <= 4.01; z += 0.4) {
      pts.push({
        z: Number(z.toFixed(1)),
        ReLU: Number(Math.max(0, z).toFixed(2)),
        Tanh: Number(Math.tanh(z).toFixed(2)),
        Sigmoid: Number((1 / (1 + Math.exp(-z))).toFixed(2)),
      });
    }
    return pts;
  }, []);
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="z" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <Legend />
          <Line type="monotone" dataKey="ReLU" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="Tanh" stroke="#8b5cf6" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="Sigmoid" stroke="#10b981" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const BiasVarianceChart: React.FC = () => {
  const data = [
    { complexity: '1 (Simple)', bias2: 0.72, variance: 0.04, total: 0.81 },
    { complexity: '2', bias2: 0.42, variance: 0.08, total: 0.55 },
    { complexity: '3 (Sweet Spot)', bias2: 0.2, variance: 0.14, total: 0.39 },
    { complexity: '4', bias2: 0.1, variance: 0.28, total: 0.43 },
    { complexity: '5 (Complex)', bias2: 0.05, variance: 0.56, total: 0.66 },
  ];
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis dataKey="complexity" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <Legend />
          <Line type="monotone" dataKey="bias2" stroke="#3b82f6" strokeWidth={2} name="Bias²" />
          <Line type="monotone" dataKey="variance" stroke="#f43f5e" strokeWidth={2} name="Variance" />
          <Line type="monotone" dataKey="total" stroke="#10b981" strokeWidth={2.8} name="Total Test Error" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

const KMeansChart: React.FC = () => {
  const c1 = [{ x: 1.5, y: 2.0 }, { x: 1.8, y: 2.4 }, { x: 2.1, y: 1.7 }, { x: 1.3, y: 1.6 }];
  const c2 = [{ x: 6.0, y: 6.5 }, { x: 6.4, y: 6.1 }, { x: 5.8, y: 5.9 }, { x: 6.2, y: 6.9 }];
  const c3 = [{ x: 8.2, y: 2.0 }, { x: 8.7, y: 2.5 }, { x: 7.9, y: 2.7 }, { x: 8.5, y: 1.8 }];
  const centroids = [{ x: 1.68, y: 1.93 }, { x: 6.1, y: 6.35 }, { x: 8.33, y: 2.25 }];

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer>
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
          <XAxis type="number" dataKey="x" domain={[0, 10]} tick={{ fontSize: 11 }} />
          <YAxis type="number" dataKey="y" domain={[0, 8]} tick={{ fontSize: 11 }} />
          <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
          <Legend />
          <Scatter name="Cluster 1" data={c1} fill="#3b82f6" />
          <Scatter name="Cluster 2" data={c2} fill="#10b981" />
          <Scatter name="Cluster 3" data={c3} fill="#8b5cf6" />
          <Scatter name="Centroids (μ)" data={centroids} fill="#f43f5e" shape="diamond" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
};

// Reusable clean SVG diagram builder for architecture/flow visuals
const FlowBoxesSVG: React.FC<{
  steps: { label: string; sub?: string; color: string }[];
  vertical?: boolean;
}> = ({ steps }) => (
  <svg viewBox={`0 0 ${Math.max(steps.length * 160, 480)} 110`} className="w-full h-auto max-h-40">
    <defs>
      <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
      </marker>
    </defs>
    {steps.map((s, i) => {
      const x = i * 160 + 16;
      return (
        <g key={i}>
          <rect x={x} y="20" width="126" height="68" rx="12" fill={s.color} fillOpacity="0.14" stroke={s.color} strokeWidth="2" />
          <text x={x + 63} y={s.sub ? '49' : '58'} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100" fontSize="12" fontWeight="700">
            {s.label}
          </text>
          {s.sub && (
            <text x={x + 63} y="68" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400" fontSize="10">
              {s.sub}
            </text>
          )}
          {i < steps.length - 1 && (
            <line x1={x + 126} y1="54" x2={x + 154} y2="54" stroke="#64748b" strokeWidth="2" markerEnd="url(#arrow)" />
          )}
        </g>
      );
    })}
  </svg>
);

const NeuralNetSVG: React.FC = () => (
  <svg viewBox="0 0 560 210" className="w-full h-auto max-h-60">
    {[45, 105, 165].map((y1) =>
      [35, 85, 135, 180].map((y2) => (
        <line key={`${y1}-${y2}`} x1="90" y1={y1} x2="270" y2={y2} stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.2" />
      ))
    )}
    {[35, 85, 135, 180].map((y1) =>
      [70, 140].map((y2) => (
        <line key={`h-${y1}-${y2}`} x1="270" y1={y1} x2="450" y2={y2} stroke="#94a3b8" strokeOpacity="0.45" strokeWidth="1.2" />
      ))
    )}
    {[45, 105, 165].map((y, i) => (
      <g key={i}>
        <circle cx="90" cy={y} r="18" fill="#3b82f6" fillOpacity="0.2" stroke="#3b82f6" strokeWidth="2" />
        <text x="90" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">x{i + 1}</text>
      </g>
    ))}
    {[35, 85, 135, 180].map((y, i) => (
      <g key={i}>
        <circle cx="270" cy={y} r="18" fill="#8b5cf6" fillOpacity="0.2" stroke="#8b5cf6" strokeWidth="2" />
        <text x="270" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">h{i + 1}</text>
      </g>
    ))}
    {[70, 140].map((y, i) => (
      <g key={i}>
        <circle cx="450" cy={y} r="18" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="2" />
        <text x="450" y={y + 4} textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">ŷ{i + 1}</text>
      </g>
    ))}
    <text x="90" y="205" textAnchor="middle" fontSize="11" className="fill-slate-500">Input Layer</text>
    <text x="270" y="205" textAnchor="middle" fontSize="11" className="fill-slate-500">Hidden Layer (ReLU)</text>
    <text x="450" y="205" textAnchor="middle" fontSize="11" className="fill-slate-500">Output (Softmax)</text>
  </svg>
);

const MemorySVG: React.FC = () => (
  <svg viewBox="0 0 560 175" className="w-full h-auto max-h-48">
    <rect x="20" y="20" width="210" height="135" rx="14" fill="#3b82f6" fillOpacity="0.1" stroke="#3b82f6" strokeWidth="2" />
    <text x="125" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2563eb">Stack Memory (References)</text>
    <rect x="44" y="58" width="162" height="32" rx="8" fill="#3b82f6" fillOpacity="0.2" />
    <text x="125" y="79" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">scores → 0x7FA1</text>
    <rect x="44" y="102" width="162" height="32" rx="8" fill="#3b82f6" fillOpacity="0.2" />
    <text x="125" y="123" textAnchor="middle" fontSize="11" className="fill-slate-800 dark:fill-slate-100">alias  → 0x7FA1</text>

    <rect x="300" y="20" width="240" height="135" rx="14" fill="#10b981" fillOpacity="0.1" stroke="#10b981" strokeWidth="2" />
    <text x="420" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#059669">Private Heap (Objects)</text>
    <rect x="325" y="64" width="190" height="68" rx="10" fill="#10b981" fillOpacity="0.2" stroke="#10b981" strokeWidth="1.5" />
    <text x="420" y="88" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">0x7FA1: list [92, 85, 98]</text>
    <text x="420" y="110" textAnchor="middle" fontSize="11" className="fill-slate-600 dark:fill-slate-300">refcount = 2 | GC tracked</text>

    <line x1="206" y1="74" x2="322" y2="90" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
    <line x1="206" y1="118" x2="322" y2="104" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
  </svg>
);

const TransformerSVG: React.FC = () => (
  <FlowBoxesSVG
    steps={[
      { label: 'Token + Pos Emb', sub: 'X + PE', color: '#3b82f6' },
      { label: 'Multi-Head Attn', sub: 'Q·Kᵀ / √dₖ', color: '#8b5cf6' },
      { label: 'Add & LayerNorm', sub: 'Residual', color: '#10b981' },
      { label: 'Feed-Forward', sub: 'MLP + GELU', color: '#f59e0b' },
      { label: 'Linear + Softmax', sub: 'Next Token P', color: '#f43f5e' },
    ]}
  />
);

export const VisualDiagram: React.FC<VisualDiagramProps> = ({ kind, title, caption }) => {
  const renderVisual = () => {
    switch (kind) {
      case 'stats-overview':
        return <StatsOverviewSVG />;
      case 'population-sample':
        return <PopulationSampleSVG />;
      case 'central-tendency':
        return <CentralTendencyChart />;
      case 'spread-variance':
        return <SpreadVarianceChart />;
      case 'bessel-correction':
        return <BesselCorrectionSVG />;
      case 'variable-types':
        return <VariableTypesSVG />;
      case 'random-variable-map':
        return <RandomVariableSVG />;
      case 'histogram-shape':
        return <HistogramChart />;
      case 'boxplot-quartiles':
        return <BoxPlotSVG />;
      case 'correlation-scatter':
        return <CorrelationScatterChart />;
      case 'probability-scale':
        return <ProbabilityScaleSVG />;
      case 'venn-disjoint':
        return <VennDisjointSVG />;
      case 'probability-tree':
        return <ProbabilityTreeSVG />;
      case 'discrete-vs-continuous':
        return <DiscreteVsContinuousSVG />;
      case 'pmf-pdf-cdf':
        return <PdfCdfChart />;
      case 'bernoulli-dist':
        return <BernoulliChart />;
      case 'binomial-dist':
        return <BinomialChart />;
      case 'poisson-dist':
        return <PoissonChart />;
      case 'uniform-dist':
        return <UniformDistChart />;
      case 'standard-normal':
        return <StandardNormalChart />;
      case 'exponential-dist':
        return <ExponentialDistChart />;
      case 'clt-diagram':
        return <CltDiagramChart />;
      case 'sampling-dist':
        return <SamplingDistSVG />;
      case 'confidence-interval':
        return <ConfidenceIntervalSVG />;
      case 'hypothesis-workflow':
        return <HypothesisWorkflowSVG />;
      case 'hypothesis-test':
        return <HypothesisRejectionChart />;
      case 'type-errors-matrix':
        return <TypeErrorsMatrixSVG />;
      case 't-distribution':
        return <TDistributionChart />;
      case 'chi-square-dist':
        return <ChiSquareChart />;
      case 'anova-f-dist':
        return <AnovaDiagramSVG />;
      case 'feature-engineering-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Raw Features', sub: 'Dates / Ratios / Text', color: '#3b82f6' },
              { label: 'Transform & Impute', sub: 'Log / Median / Mode', color: '#8b5cf6' },
              { label: 'Scale & Encode', sub: 'Fit on TRAIN only!', color: '#f59e0b' },
              { label: 'ML Pipeline', sub: 'Zero data leakage', color: '#10b981' },
            ]}
          />
        );
      case 'feature-scaling-compare':
        return <FeatureScalingChart />;
      case 'categorical-encoding':
        return <CategoricalEncodingSVG />;
      case 'missing-value-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Detect NaNs', sub: 'MCAR / MAR / MNAR', color: '#f43f5e' },
              { label: 'Flag Missing', sub: 'is_missing col', color: '#f59e0b' },
              { label: 'Impute (Train)', sub: 'Mean / Median / KNN', color: '#3b82f6' },
              { label: 'Clean Matrix', sub: 'Verify zero nulls', color: '#10b981' },
            ]}
          />
        );
      case 'feature-selection-flow':
        return <FeatureSelectionSVG />;
      case 'eda-workflow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Inspect Schema', sub: 'Shape, dtypes, head', color: '#3b82f6' },
              { label: 'Nulls & Dupes', sub: 'Audit data quality', color: '#f59e0b' },
              { label: 'Clean & Fix', sub: 'Types & valid ranges', color: '#8b5cf6' },
              { label: 'Explore Shapes', sub: 'Uni / Bi / Multi', color: '#10b981' },
            ]}
          />
        );
      case 'correlation-heatmap':
        return <CorrelationHeatmapSVG />;
      case 'eda-chart-picker':
        return <EdaChartPickerSVG />;
      case 'distribution-normal':
      case 'distribution-compare':
        return <NormalDistChart />;
      case 'linear-regression':
        return <LinearRegressionChart />;
      case 'gradient-descent':
        return <GradientDescentChart />;
      case 'sigmoid-curve':
        return <SigmoidChart />;
      case 'activation-functions':
        return <ActivationChart />;
      case 'bias-variance':
        return <BiasVarianceChart />;
      case 'kmeans-clusters':
        return <KMeansChart />;
      case 'pca-projection':
        return <PcaProjectionSVG />;
      case 'svm-margin':
        return <SvmMarginSVG />;
      case 'ml-overview':
        return <MlOverviewSVG />;
      case 'ml-lifecycle':
        return <MlLifecycleSVG />;
      case 'regularization-l1-l2':
        return <RegularizationSVG />;
      case 'roc-auc-curve':
        return <RocAucChart />;
      case 'bayes-theorem':
        return <BayesTheoremSVG />;
      case 'knn-neighbors':
        return <KnnNeighborsSVG />;
      case 'dendrogram':
        return <DendrogramSVG />;
      case 'dbscan-density':
        return <DbscanDensitySVG />;
      case 'silhouette-plot':
        return <SilhouettePlotSVG />;
      case 'anomaly-detection':
        return <AnomalyDetectionSVG />;
      case 'python-functions':
        return <PythonFunctionsSVG />;
      case 'python-modules':
        return <PythonModulesSVG />;
      case 'python-file-io':
        return <PythonFileIOSVG />;
      case 'python-exception':
        return <PythonExceptionSVG />;
      case 'python-advanced':
        return <PythonAdvancedSVG />;
      case 'python-pandas':
        return <PythonPandasSVG />;
      case 'python-sqlite':
        return <PythonSQLiteSVG />;
      case 'python-logging':
        return <PythonLoggingSVG />;
      case 'python-concurrency':
        return <PythonConcurrencySVG />;
      case 'python-flask':
        return <PythonFlaskSVG />;
      case 'python-streamlit':
        return <PythonStreamlitSVG />;
      case 'backprop-flow':
        return <BackpropFlowSVG />;
      case 'bidirectional-rnn':
        return <BiRnnSVG />;
      case 'lora-adapter':
        return <LoraAdapterSVG />;
      case 'claude-code-arch':
        return <ClaudeCodeArchSVG />;
      case 'interview-roleplay':
        return <InterviewRoleplaySVG />;
      case 'tfidf-bow':
        return <TfidfBowSVG />;
      case 'word-embeddings':
        return <WordEmbeddingsSVG />;
      case 'genai-paradigm':
        return <GenAiParadigmSVG />;
      case 'huggingface-flow':
        return <HuggingFaceFlowSVG />;
      case 'prompt-engineering-flow':
        return <PromptEngFlowSVG />;
      case 'open-source-llm':
        return <OpenSourceLlmSVG />;
      case 'pydantic-schema':
        return <PydanticSchemaSVG />;
      case 'mcp-architecture':
        return <McpArchitectureSVG />;
      case 'bert-encoder':
        return <BertEncoderSVG />;
      case 'knowledge-distillation':
        return <KnowledgeDistillationSVG />;
      case 'vit-patches':
        return <VitPatchesSVG />;
      case 'audio-llm-tts':
        return <AudioLlmTtsSVG />;
      case 'self-learn-roadmap':
        return <SelfLearnRoadmapSVG />;
      case 'vector-dot-product':
        return <VectorDotProductSVG />;
      case 'matrix-multiply':
        return <MatrixMultiplySVG />;
      case 'matrix-transpose':
        return <MatrixTransposeSVG />;
      case 'neural-network':
        return <NeuralNetSVG />;
      case 'python-memory':
        return <MemorySVG />;
      case 'transformer-arch':
        return <TransformerSVG />;
      case 'attention-qkv':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Query (Q)', sub: 'What I look for', color: '#3b82f6' },
              { label: 'Key (K)', sub: 'What I offer', color: '#8b5cf6' },
              { label: 'Scaled Softmax', sub: 'Attention Weights', color: '#f59e0b' },
              { label: 'Value (V)', sub: 'Weighted Context', color: '#10b981' },
            ]}
          />
        );
      case 'lstm-gates':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Forget Gate (fₜ)', sub: 'Drop old info', color: '#f43f5e' },
              { label: 'Input Gate (iₜ)', sub: 'Select new info', color: '#3b82f6' },
              { label: 'Cell State (Cₜ)', sub: 'Long-term highway', color: '#10b981' },
              { label: 'Output Gate (oₜ)', sub: 'Emit hₜ', color: '#8b5cf6' },
            ]}
          />
        );
      case 'rnn-unrolled':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Step t−1', sub: 'xₜ₋₁ → hₜ₋₁', color: '#3b82f6' },
              { label: 'Step t', sub: 'xₜ + hₜ₋₁ → hₜ', color: '#8b5cf6' },
              { label: 'Step t+1', sub: 'xₜ₊₁ + hₜ → hₜ₊₁', color: '#10b981' },
              { label: 'Output', sub: 'Dense + Softmax', color: '#f59e0b' },
            ]}
          />
        );
      case 'encoder-decoder':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Source Tokens', sub: 'Input sentence', color: '#3b82f6' },
              { label: 'Encoder Stack', sub: 'Read context', color: '#8b5cf6' },
              { label: 'Context Vector', sub: 'Latent bridge', color: '#f59e0b' },
              { label: 'Decoder Stack', sub: 'Generate output', color: '#10b981' },
            ]}
          />
        );
      case 'cnn-convolution':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'RGB Image', sub: 'H × W × 3', color: '#3b82f6' },
              { label: 'Conv + ReLU', sub: 'Edge/Texture maps', color: '#8b5cf6' },
              { label: 'Max Pooling', sub: 'Downsample 2×2', color: '#f59e0b' },
              { label: 'Flatten + Dense', sub: 'Class scores', color: '#10b981' },
            ]}
          />
        );
      case 'python-execution':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Source (.py)', sub: 'Human code', color: '#3b82f6' },
              { label: 'Bytecode (.pyc)', sub: 'Compiler', color: '#8b5cf6' },
              { label: 'CPython VM', sub: 'Interpreter loop', color: '#f59e0b' },
              { label: 'Output / I/O', sub: 'Stdout / files', color: '#10b981' },
            ]}
          />
        );
      case 'control-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Input State', sub: 'Variables', color: '#3b82f6' },
              { label: 'Condition', sub: 'if / elif / else', color: '#f59e0b' },
              { label: 'Loop Repeat', sub: 'for / while', color: '#8b5cf6' },
              { label: 'Next Step', sub: 'Result', color: '#10b981' },
            ]}
          />
        );
      case 'data-structures':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'List [ ]', sub: 'Ordered • Mutable', color: '#3b82f6' },
              { label: 'Tuple ( )', sub: 'Ordered • Fixed', color: '#8b5cf6' },
              { label: 'Set { }', sub: 'Unique • Fast in', color: '#f59e0b' },
              { label: 'Dict {k:v}', sub: 'O(1) key lookup', color: '#10b981' },
            ]}
          />
        );
      case 'oop-hierarchy':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Base Class', sub: 'Model (ABC)', color: '#3b82f6' },
              { label: 'Inherit', sub: 'super().__init__', color: '#8b5cf6' },
              { label: 'Override', sub: 'fit() / predict()', color: '#f59e0b' },
              { label: 'Polymorphism', sub: 'Uniform API', color: '#10b981' },
            ]}
          />
        );
      case 'decision-tree':
        return <DecisionTreeSVG />;
      case 'random-forest':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Bootstrap Data', sub: 'Random samples', color: '#3b82f6' },
              { label: 'Split Nodes', sub: 'Best Gini/Entropy', color: '#8b5cf6' },
              { label: 'Diverse Trees', sub: 'Random features', color: '#f59e0b' },
              { label: 'Vote / Average', sub: 'Final ensemble', color: '#10b981' },
            ]}
          />
        );
      case 'boosting-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Tree 1 (Weak)', sub: 'Initial predictions', color: '#3b82f6' },
              { label: 'Compute Errors', sub: 'Residuals / weights', color: '#f43f5e' },
              { label: 'Tree 2 Focus', sub: 'Fix hard cases', color: '#f59e0b' },
              { label: 'Weighted Sum', sub: 'Strong ensemble', color: '#10b981' },
            ]}
          />
        );
      case 'docker-vs-vm':
        return <DockerVsVmCompareSVG />;
      case 'docker-build-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Dockerfile', sub: 'Recipe layers', color: '#3b82f6' },
              { label: 'Docker Image', sub: 'Immutable build', color: '#8b5cf6' },
              { label: 'Container', sub: 'Isolated process', color: '#10b981' },
              { label: 'Registry / Cloud', sub: 'ECR / App Service', color: '#f59e0b' },
            ]}
          />
        );
      case 'git-branching':
        return <GitBranchGraphSVG />;
      case 'nlp-pipeline':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Raw Text', sub: 'Reviews / SMS', color: '#3b82f6' },
              { label: 'Clean & Tokenize', sub: 'Lemma + Stopwords', color: '#8b5cf6' },
              { label: 'Vectorize', sub: 'TF-IDF / Word2Vec', color: '#f59e0b' },
              { label: 'ML / Neural', sub: 'Predict class', color: '#10b981' },
            ]}
          />
        );
      case 'rag-architecture':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'User Query', sub: 'Question', color: '#06b6d4' },
              { label: 'Embedding', sub: 'Dense vector', color: '#3b82f6' },
              { label: 'Vector Search', sub: 'Top-k Docs', color: '#8b5cf6' },
              { label: 'LLM Context', sub: 'Grounded prompt', color: '#f59e0b' },
              { label: 'Final Answer', sub: 'With citations', color: '#10b981' },
            ]}
          />
        );
      case 'vector-search':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Raw Docs', sub: 'PDFs / Wiki', color: '#06b6d4' },
              { label: 'Chunk + Embed', sub: 'Overlap slices', color: '#3b82f6' },
              { label: 'Vector Index', sub: 'Metadata ACLs', color: '#8b5cf6' },
              { label: 'Cosine / Hybrid', sub: 'Semantic match', color: '#10b981' },
            ]}
          />
        );
      case 'agent-workflow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Planner', sub: 'Decompose goal', color: '#06b6d4' },
              { label: 'Memory', sub: 'Short + Long', color: '#8b5cf6' },
              { label: 'Tools & API', sub: 'Executor', color: '#f59e0b' },
              { label: 'Evaluator', sub: 'Verify / loop', color: '#10b981' },
            ]}
          />
        );
      case 'multi-agent':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Research Agent', sub: 'Collect facts', color: '#06b6d4' },
              { label: 'Analysis Agent', sub: 'Process data', color: '#3b82f6' },
              { label: 'Writing Agent', sub: 'Draft report', color: '#8b5cf6' },
              { label: 'Review Agent', sub: 'Validate QA', color: '#10b981' },
            ]}
          />
        );
      case 'tool-calling':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'User Request', sub: 'Natural language', color: '#06b6d4' },
              { label: 'LLM Selector', sub: 'JSON schema', color: '#8b5cf6' },
              { label: 'Backend API', sub: 'Validated exec', color: '#f59e0b' },
              { label: 'Final Reply', sub: 'Action confirmed', color: '#10b981' },
            ]}
          />
        );
      case 'langgraph-flow':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'START State', sub: 'TypedDict / msgs', color: '#6366f1' },
              { label: 'Agent Node', sub: 'Reason & plan', color: '#8b5cf6' },
              { label: 'Router Edge', sub: 'Condition check', color: '#f59e0b' },
              { label: 'ToolNode Loop', sub: 'Execute & return', color: '#06b6d4' },
              { label: 'END + Save', sub: 'Checkpoint', color: '#10b981' },
            ]}
          />
        );
      case 'agentic-rag':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Query Router', sub: 'Vector / Web / LLM', color: '#6366f1' },
              { label: 'Retrieve Docs', sub: 'Top-k chunks', color: '#3b82f6' },
              { label: 'Grade Relevance', sub: 'Filter / Rewrite', color: '#f59e0b' },
              { label: 'Web Fallback', sub: 'CRAG if weak', color: '#f43f5e' },
              { label: 'Cited Answer', sub: 'Grounded check', color: '#10b981' },
            ]}
          />
        );
      case 'gateway-guardrails':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Input Guard', sub: 'PII & injection', color: '#f43f5e' },
              { label: 'LLM Gateway', sub: 'Route / fallback', color: '#6366f1' },
              { label: 'Cache & Limits', sub: 'Cost & latency', color: '#f59e0b' },
              { label: 'Output Guard', sub: 'Policy & schema', color: '#10b981' },
            ]}
          />
        );
      case 'deep-agents':
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Write', sub: 'Files & scratchpad', color: '#6366f1' },
              { label: 'Select', sub: 'Skills & RAG JIT', color: '#3b82f6' },
              { label: 'Compress', sub: 'Summarize history', color: '#f59e0b' },
              { label: 'Isolate', sub: 'Sub-agent windows', color: '#10b981' },
            ]}
          />
        );
      case 'probability-venn':
        return (
          <svg viewBox="0 0 460 175" className="w-full h-auto max-h-48">
            <rect x="20" y="10" width="420" height="154" rx="14" fill="#64748b" fillOpacity="0.08" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="38" y="32" fontSize="11" className="fill-slate-500">Sample Space Ω</text>
            <circle cx="185" cy="86" r="50" fill="#3b82f6" fillOpacity="0.22" stroke="#3b82f6" strokeWidth="2.5" />
            <circle cx="265" cy="86" r="50" fill="#10b981" fillOpacity="0.22" stroke="#10b981" strokeWidth="2.5" />
            <text x="155" y="90" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">A</text>
            <text x="225" y="90" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-900 dark:fill-white">A∩B</text>
            <text x="295" y="90" textAnchor="middle" fontSize="13" fontWeight="700" className="fill-slate-800 dark:fill-slate-100">B</text>
            <text x="230" y="152" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-slate-700 dark:fill-slate-300">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</text>
          </svg>
        );
      case 'mlops-lifecycle':
      case 'pipeline-flow':
      default:
        return (
          <FlowBoxesSVG
            steps={[
              { label: 'Ingest & Validate', sub: 'Schema & drift', color: '#3b82f6' },
              { label: 'Train & Track', sub: 'MLflow + DVC', color: '#8b5cf6' },
              { label: 'Package & CI/CD', sub: 'Docker + Actions', color: '#f59e0b' },
              { label: 'Serve & Monitor', sub: 'API + alerts', color: '#10b981' },
            ]}
          />
        );
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{title}</h4>
        <span className="badge bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          Interactive Visual
        </span>
      </div>
      <div className="rounded-xl bg-slate-50/70 dark:bg-slate-950/60 border border-slate-100 dark:border-slate-800/80 p-3 sm:p-4">
        {renderVisual()}
      </div>
      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{caption}</p>
    </div>
  );
};
