import type { DiagramKind, FormulaItem, LessonContent, ModuleSlug } from '../../types/curriculum';
import type { FlatLessonRef } from '../syllabus';
import { FORMULAS } from './formulaLibrary';
import { TOPIC_DEFINITIONS } from './topicDefinitions';
import { TOPIC_CODE_EXAMPLES } from './topicCodeExamples';
import { START_HERE_CORE_LESSONS } from './startHereCore';
import { MATH_BRIDGE_CORE_LESSONS } from './mathBridgeCore';
import { PYTHON_CORE_LESSONS } from './pythonCore';
import { STATS_CORE_LESSONS } from './statsCore';
import { ML_CORE_LESSONS } from './mlCore';
import { AI_CORE_LESSONS } from './aiCore';
import { RAG_CORE_LESSONS } from './ragCore';
import { GENAI_CORE_LESSONS } from './genaiCore';
import { AGENTIC_CORE_LESSONS } from './agenticCore';
import { MCP_CORE_LESSONS } from './mcpCore';
import { LLM_FINETUNE_CORE_LESSONS } from './llmFinetuneCore';

const BESPOKE_LESSONS: Record<string, LessonContent> = {
  ...START_HERE_CORE_LESSONS,
  ...MATH_BRIDGE_CORE_LESSONS,
  ...PYTHON_CORE_LESSONS,
  ...STATS_CORE_LESSONS,
  ...ML_CORE_LESSONS,
  ...AI_CORE_LESSONS,
  ...RAG_CORE_LESSONS,
  ...GENAI_CORE_LESSONS,
  ...AGENTIC_CORE_LESSONS,
  ...MCP_CORE_LESSONS,
  ...LLM_FINETUNE_CORE_LESSONS,
};

function pickFormulas(ref: FlatLessonRef): FormulaItem[] {
  const text = `${ref.subtopic.slug} ${ref.subtopic.title} ${(ref.subtopic.formulaNames || []).join(' ')}`.toLowerCase();
  const list: FormulaItem[] = [];
  const push = (key: string) => {
    const f = FORMULAS[key];
    if (f && !list.includes(f)) list.push(f);
  };

  if (text.includes('mean') && !text.includes('k-means')) push('mean');
  if (text.includes('n-1') || text.includes('sample-variance')) push('sampleVariance');
  if (text.includes('variance') && !text.includes('bias') && !text.includes('explained')) push('sampleVariance');
  if (text.includes('std') || text.includes('standard-deviation')) push('stdDev');
  if (text.includes('covariance')) push('covariance');
  if (text.includes('correlation')) push('pearsonCorr');
  if (text.includes('quartile') || text.includes('iqr') || text.includes('outlier') || text.includes('five-number')) push('iqr');
  if (text.includes('addition') || text.includes('mutually')) push('additionRule');
  if (text.includes('multiplication') || text.includes('independent') || text.includes('dependent')) push('multiplicationRule');
  if (text.includes('bayes') || text.includes('conditional')) push('bayes');
  if (text.includes('normal') || text.includes('gaussian') || text.includes('pdf')) push('normalPdf');
  if (text.includes('z-score') || text.includes('standard-normal') || text.includes('standardization') || text.includes('z-test')) push('zScore');
  if (text.includes('central-limit') || text.includes('sampling')) push('standardError');
  if (text.includes('confidence')) push('confidenceInterval');
  if (text.includes('t-test')) push('tStat');
  if (text.includes('chi-square')) push('chiSquare');
  if (text.includes('normalization') || text.includes('scaling')) push('minMax');
  if (text.includes('celsius')) push('celsiusToFahrenheit');
  if (text.includes('area-of-rectangle')) push('areaRect');
  if (text.includes('distance-covered')) push('distanceFormula');
  if (text.includes('lift-rounds')) push('liftRounds');
  if (text.includes('line-equation')) push('linearReg');
  if (text.includes('multiple-linear')) push('multipleLinearReg');
  if (text.includes('linear-regression') && list.length === 0) push('linearReg');
  if (text.includes('mse') || (text.includes('cost-function') && ref.section.slug === 'linear-regression')) push('mse');
  if (text.includes('mae')) push('mae');
  if (text.includes('gradient-descent') || text.includes('sgd') || text.includes('momentum') || text.includes('adam') || text.includes('rmsprop') || text.includes('adagrad')) push('gradientDescent');
  if (text.includes('ridge')) push('ridgeCost');
  if (text.includes('lasso') || text.includes('elasticnet')) push('lassoCost');
  if (text.includes('sigmoid')) push('sigmoid');
  if (text.includes('cross-entropy') || text.includes('log-loss') || text.includes('logistic-cost')) push('bce');
  if (text.includes('entropy') || text.includes('information-gain')) push('entropy');
  if (text.includes('gini')) push('gini');
  if (text.includes('euclidean') || text.includes('distance-metrics') || text.includes('knn')) push('euclidean');
  if (text.includes('softmax')) push('softmax');
  if (text.includes('attention') || text.includes('query-key-value') || text.includes('transformer-qkv')) push('attention');
  if (text.includes('positional')) push('posEncoding');
  if (text.includes('tf-idf')) push('tfidf');
  if (text.includes('silhouette')) push('silhouette');
  if (text.includes('adaboost') || text.includes('weight-updating')) push('adaboostAlpha');
  if (text.includes('xgboost')) push('xgboostObj');
  if (text.includes('convolution') || text.includes('padding') || text.includes('pooling') || text.includes('rgb')) push('convSize');
  if (text.includes('bias-variance') || text.includes('overfitting')) push('biasVariance');
  if (text.includes('forget-gate') || text.includes('input-gate') || text.includes('output-gate') || text.includes('lstm')) push('lstmForget');
  if (text.includes('rnn') || text.includes('bptt')) push('rnnState');
  if (text.includes('cosine') || text.includes('rag') || text.includes('vector') || text.includes('chunking')) push('cosineSimilarity');
  if (text.includes('lora') || text.includes('qlora') || text.includes('peft')) push('lora');
  if (text.includes('temperature') || text.includes('llm-architecture') || text.includes('chat-completion')) push('tempSoftmax');

  return list;
}

function pickDiagram(ref: FlatLessonRef): DiagramKind {
  // Map current section numbers back cleanly onto canonical diagram slots
  const secNum = ref.section.number;
  const slug = ref.subtopic.slug;
  if (ref.module.slug === 'start-here') {
    if (slug === 'what-is-ai-ml-llm') return 'ml-overview';
    if (slug === 'how-to-self-learn-ai') return 'self-learn-roadmap';
    if (slug === 'files-terminal-apis-json') return 'tool-calling';
    if (slug === 'reading-python-errors') return 'python-exception';
    if (slug === 'choosing-free-ai-tools') return 'python-execution';
    return 'nlp-pipeline';
  }
  if (ref.section.slug === 'math-foundations-bridge') {
    if (slug === 'vectors-dot-product') return 'vector-dot-product';
    if (slug === 'matrices-multiplication') return 'matrix-multiply';
    if (slug === 'transpose-shapes') return 'matrix-transpose';
    if (slug === 'chain-rule-intuition') return 'backprop-flow';
    return 'gradient-descent';
  }
  const s = secNum <= 26 ? secNum - 1 : secNum - 2;
  if (s === 1 || s === 2) return 'python-execution';
  if (s === 3) return 'control-flow';
  if (s === 4 || s === 7) return 'data-structures';
  if (s === 5) return 'python-functions';
  if (s === 6) return slug === 'line-equation' ? 'linear-regression' : 'python-functions';
  if (s === 8) return 'python-modules';
  if (s === 9) return 'python-file-io';
  if (s === 10) return 'python-exception';
  if (s === 11) return 'oop-hierarchy';
  if (s === 12) return 'python-advanced';
  if (s === 13) return 'python-pandas';
  if (s === 14) return 'python-sqlite';
  if (s === 15) return 'python-logging';
  if (s === 16) return 'python-concurrency';
  if (s === 17) return 'python-memory';
  if (s === 18) return 'python-flask';
  if (s === 19) return 'python-streamlit';

  // Section 20: Introduction to Statistics
  if (s === 20) {
    if (slug === 'statistics-fundamentals' || slug === 'descriptive-statistics') return 'stats-overview';
    if (slug === 'inferential-statistics-intro' || slug === 'population-and-sample') return 'population-sample';
    if (slug === 'mean-median-mode') return 'central-tendency';
    if (slug === 'variance' || slug === 'standard-deviation') return 'spread-variance';
    if (slug === 'sample-variance-n-minus-1') return 'bessel-correction';
    if (slug === 'stat-variables') return 'variable-types';
    if (slug === 'random-variables') return 'random-variable-map';
    if (slug === 'histograms') return 'histogram-shape';
    if (slug === 'percentiles' || slug === 'quartiles' || slug === 'five-number-summary') return 'boxplot-quartiles';
    if (slug === 'correlation' || slug === 'covariance') return 'correlation-scatter';
    return 'stats-overview';
  }

  // Section 21: Probability
  if (s === 21) {
    if (slug === 'probability-fundamentals') return 'probability-scale';
    if (slug === 'mutually-exclusive-events') return 'venn-disjoint';
    if (slug === 'addition-rule' || slug === 'non-mutually-exclusive-events') return 'probability-venn';
    if (slug === 'multiplication-rule' || slug === 'independent-events' || slug === 'dependent-events') return 'probability-tree';
    return 'probability-venn';
  }

  // Section 22: Probability Distributions
  if (s === 22) {
    if (slug === 'discrete-vs-continuous-distributions') return 'discrete-vs-continuous';
    if (slug === 'pmf-pdf-cdf') return 'pmf-pdf-cdf';
    if (slug === 'bernoulli-distribution') return 'bernoulli-dist';
    if (slug === 'binomial-distribution') return 'binomial-dist';
    if (slug === 'poisson-distribution') return 'poisson-dist';
    if (slug === 'uniform-distribution') return 'uniform-dist';
    if (slug === 'normal-distribution') return 'distribution-normal';
    if (slug === 'standard-normal-distribution') return 'standard-normal';
    if (slug === 'exponential-distribution') return 'exponential-dist';
    if (slug === 'central-limit-theorem') return 'clt-diagram';
    return 'distribution-normal';
  }

  // Section 23: Inferential Statistics
  if (s === 23) {
    if (slug === 'sampling-distributions') return 'sampling-dist';
    if (slug === 'confidence-intervals') return 'confidence-interval';
    if (slug === 'hypothesis-testing' || slug === 'null-alternative-hypotheses') return 'hypothesis-workflow';
    if (slug === 'p-values' || slug === 'significance-levels' || slug === 'z-test') return 'hypothesis-test';
    if (slug === 'type-1-type-2-errors') return 'type-errors-matrix';
    if (slug === 't-test') return 't-distribution';
    if (slug === 'chi-square-test') return 'chi-square-dist';
    if (slug === 'anova') return 'anova-f-dist';
    return 'hypothesis-test';
  }

  // Section 24: Feature Engineering
  if (s === 24) {
    if (slug === 'feature-creation') return 'feature-engineering-flow';
    if (slug === 'feature-transformation' || slug === 'feature-scaling' || slug === 'standardization' || slug === 'normalization') return 'feature-scaling-compare';
    if (slug === 'encoding-categorical-variables') return 'categorical-encoding';
    if (slug === 'missing-value-treatment') return 'missing-value-flow';
    if (slug === 'outlier-handling') return 'boxplot-quartiles';
    if (slug === 'feature-selection') return 'feature-selection-flow';
    return 'feature-engineering-flow';
  }

  // Section 25: Exploratory Data Analysis
  if (s === 25) {
    if (slug === 'data-understanding' || slug === 'eda-data-cleaning') return 'eda-workflow';
    if (slug === 'univariate-analysis') return 'histogram-shape';
    if (slug === 'bivariate-analysis') return 'correlation-scatter';
    if (slug === 'multivariate-analysis' || slug === 'correlation-analysis') return 'correlation-heatmap';
    if (slug === 'eda-visualization') return 'eda-chart-picker';
    if (slug === 'feature-engineering-workflow') return 'feature-engineering-flow';
    return 'eda-workflow';
  }
  // Sections 26–45: Machine Learning
  if (s === 26) {
    if (slug.includes('overfitting') || slug.includes('bias-variance')) return 'bias-variance';
    if (slug.includes('train') && slug.includes('test')) return 'ml-lifecycle';
    return 'ml-overview';
  }
  if (s === 27) {
    if (slug.includes('gradient-descent')) return 'gradient-descent';
    return 'linear-regression';
  }
  if (s === 28) {
    if (slug.includes('cross-validation') || slug.includes('hyperparameter')) return 'ml-lifecycle';
    return 'regularization-l1-l2';
  }
  if (s === 29) return 'ml-lifecycle';
  if (s === 30) {
    if (slug.includes('roc') || slug.includes('auc')) return 'roc-auc-curve';
    if (slug.includes('performance') || slug.includes('imbalanced')) return 'type-errors-matrix';
    if (slug.includes('grid') || slug.includes('random')) return 'ml-lifecycle';
    return 'sigmoid-curve';
  }
  if (s === 31) return 'svm-margin';
  if (s === 32) return 'bayes-theorem';
  if (s === 33) return 'knn-neighbors';
  if (s === 34) return 'decision-tree';
  if (s === 35) return 'random-forest';
  if (s === 36 || s === 37 || s === 38) return 'boosting-flow';
  if (s === 39) return 'ml-overview';
  if (s === 40) return 'pca-projection';
  if (s === 41) return 'kmeans-clusters';
  if (s === 42) return 'dendrogram';
  if (s === 43) return 'dbscan-density';
  if (s === 44) return 'silhouette-plot';
  if (s === 45) return slug.includes('dbscan') ? 'dbscan-density' : 'anomaly-detection';

  // Sections 46–50: MLOps
  if (s === 46) return slug === 'containers-vs-vms' ? 'docker-vs-vm' : 'docker-build-flow';
  if (s === 47) return 'git-branching';
  if (s === 48 || s === 49 || s === 50) return 'mlops-lifecycle';

  // Section 51: NLP
  if (s === 51) {
    if (slug.includes('one-hot') || slug.includes('bag-of-words') || slug.includes('n-grams') || slug.includes('tf-idf')) return 'tfidf-bow';
    if (slug.includes('word2vec') || slug.includes('embedding') || slug.includes('cbow') || slug.includes('skip-gram') || slug.includes('gensim')) return 'word-embeddings';
    return 'nlp-pipeline';
  }

  // Sections 52–64: Deep Learning
  if (s === 52) {
    if (slug.includes('activation') || slug === 'sigmoid' || slug === 'tanh' || slug.includes('relu') || slug === 'elu' || slug === 'softmax') return 'activation-functions';
    if (slug.includes('conv') || slug.includes('cnn') || slug.includes('pool') || slug.includes('image') || slug.includes('padding') || slug.includes('flatten') || slug.includes('rgb')) return 'cnn-convolution';
    if (slug.includes('backprop') || slug.includes('chain-rule') || slug.includes('vanishing') || slug.includes('exploding')) return 'backprop-flow';
    if (slug.includes('gradient-descent') || slug.includes('sgd') || slug.includes('momentum') || slug.includes('adagrad') || slug.includes('rmsprop') || slug.includes('adam')) return 'gradient-descent';
    return 'neural-network';
  }
  if (s === 53) return slug.includes('deploy') || slug.includes('streamlit') ? 'python-streamlit' : 'neural-network';
  if (s === 54) return slug.includes('embedding') ? 'word-embeddings' : 'nlp-pipeline';
  if (s === 55 || s === 56) return slug.includes('streamlit') ? 'python-streamlit' : 'rnn-unrolled';
  if (s === 57 || s === 58) return slug.includes('streamlit') ? 'python-streamlit' : 'lstm-gates';
  if (s === 59) return 'bidirectional-rnn';
  if (s === 60) return 'encoder-decoder';
  if (s === 61) return 'attention-qkv';
  if (s === 62) {
    if (slug.includes('attention') || slug.includes('qkv') || slug.includes('dot-product')) return 'attention-qkv';
    return 'transformer-arch';
  }
  if (s === 63) return 'claude-code-arch';
  if (s === 64) return 'interview-roleplay';

  // Sections 65–70: RAG, Agents & APIs
  if (s === 66 && slug.includes('vector')) return 'vector-search';
  if (s === 66) return 'rag-architecture';
  if (s === 67 && slug.includes('multi-agent')) return 'multi-agent';
  if (s === 67) return 'agent-workflow';
  if (s === 68) return 'tool-calling';
  if (s === 69) return 'gateway-guardrails';
  if (s === 70) return 'multi-agent';
  if (s === 65) return 'rag-architecture';

  // Sections 71–87: GenAI & LLMOps
  if (s === 71 || s === 72) return 'genai-paradigm';
  if (s === 73) return 'vector-search';
  if (s === 74) return 'transformer-arch';
  if (s === 75) return 'huggingface-flow';
  if (s === 76) return 'tool-calling';
  if (s === 77) return 'prompt-engineering-flow';
  if (s === 78) return 'vector-search';
  if (s === 79) return slug.includes('loader') ? 'rag-architecture' : 'agent-workflow';
  if (s === 80) return 'open-source-llm';
  if (s === 81 || s === 83 || s === 84) return 'rag-architecture';
  if (s === 82) return 'lora-adapter';
  if (s === 85 || s === 86) return 'mlops-lifecycle';
  if (s === 87) return 'tool-calling';

  // Sections 88–109: Agentic AI & LangGraph
  if (s === 89) return 'pydantic-schema';
  if (s === 90 && (slug.includes('splitter') || slug.includes('embedding') || slug.includes('vector') || slug.includes('faiss') || slug.includes('chroma'))) return 'vector-search';
  if (s === 90 && slug.includes('loader')) return 'rag-architecture';
  if (s === 94) return 'multi-agent';
  if (s >= 96 && s <= 100) return 'langgraph-flow';
  if (s === 101 || s === 102) return 'agentic-rag';
  if (s === 103 || s === 104) return 'gateway-guardrails';
  if (s >= 105 && s <= 108) return 'langgraph-flow';
  if (s === 109) return 'deep-agents';

  // Sections 110–115: MCP
  if (s >= 110 && s <= 113) return 'mcp-architecture';
  if (s === 114) return 'gateway-guardrails';
  if (s === 115) return 'multi-agent';

  // Sections 116–131: LLM Fine-Tuning with Hugging Face
  if (s === 116) return 'huggingface-flow';
  if (s === 117) {
    if (slug.includes('image')) return 'vit-patches';
    if (slug.includes('tts') || slug.includes('music')) return 'audio-llm-tts';
    return 'huggingface-flow';
  }
  if (s === 118) {
    if (slug.includes('seq2seq')) return 'encoder-decoder';
    if (slug.includes('attention') || slug.includes('qkv')) return 'attention-qkv';
    return 'transformer-arch';
  }
  if (s === 119 || s === 120) {
    if (slug.includes('streamlit')) return 'python-streamlit';
    if (slug.includes('cm')) return 'type-errors-matrix';
    return 'bert-encoder';
  }
  if (s === 121 || s === 122) return 'knowledge-distillation';
  if (s === 123) return 'bert-encoder';
  if (s === 124) return 'encoder-decoder';
  if (s === 125) return 'vit-patches';
  if (s === 126 || s === 127 || s === 128) return 'lora-adapter';
  if (s === 129 || s === 130) return 'audio-llm-tts';
  if (s === 131) return slug.includes('dsa') || slug.includes('attention') ? 'attention-qkv' : 'open-source-llm';

  if (s >= 88) return 'agent-workflow';
  return 'ml-overview';
}

const NO_CODE_SLUGS = new Set([
  'anaconda-installation',
  'vs-code-setup',
  'python-environment-setup',
  'conda-troubleshooting',
  'docker-installation',
  'hf-api-key-generation',
  'openai-api-key-setup',
  'openai-local-env-setup',
  'langgraph-creating-env',
  'langgraph-groq-key',
  'langgraph-langsmith-key',
  'e2e-lg-vscode-setup',
  'e2e-lg-github-repo',
  'claude-code-installation',
  'mcp-cursor-ide-setup',
  'ft-free-gpu-requirements',
  'ft-local-gpu-setup',
  'ft-colab-free-gpu',
  'ft-qwen-tts-setup',
  'ft-qft-ffmpeg',
]);

function resolveCodeExample(
  ref: FlatLessonRef,
  formulas: FormulaItem[]
): { hasCode: boolean; example: LessonContent['codeExample'] } {
  const slug = ref.subtopic.slug;
  const title = ref.subtopic.title;

  // Empty placeholder when hidden
  const emptyExample: LessonContent['codeExample'] = {
    title: '',
    code: '',
    lineByLine: [],
    expectedOutput: '',
    outputExplanation: '',
  };

  // Never show code screen on install/setup guides, quizzes, or role-plays
  if (
    NO_CODE_SLUGS.has(slug) ||
    slug.includes('quiz') ||
    slug.includes('role-play') ||
    slug.includes('roleplay')
  ) {
    return { hasCode: false, example: emptyExample };
  }

  // 1. Exact curated topic-specific code example (highest priority!)
  const exact = TOPIC_CODE_EXAMPLES[ref.key];
  if (exact) {
    return { hasCode: true, example: exact };
  }

  // 2. Data Structure Practice unique pure-Python solutions with auto-checks
  const dsSnippets: Record<string, { code: string; out: string; exp: string; tests: string }> = {
    'sum-of-list-elements': {
      code: 'nums = [12, 7, 25, 4, 18]\ntotal = 0\nfor n in nums:\n    total += n\nprint("Manual sum:", total, "| Built-in sum:", sum(nums))',
      out: 'Manual sum: 66 | Built-in sum: 66',
      exp: 'Accumulator loops run in O(n) time and O(1) extra space.',
      tests: 'assert total == 66, f"Expected total == 66, got {total}"\nassert total == sum(nums)',
    },
    'largest-list-element': {
      code: 'nums = [14, 92, 37, 81, 55]\nlargest = nums[0]\nfor n in nums[1:]:\n    if n > largest:\n        largest = n\nprint("Largest:", largest)',
      out: 'Largest: 92',
      exp: 'Initializing with `nums[0]` works even when all numbers are negative.',
      tests: 'assert largest == 92, f"Expected largest == 92, got {largest}"\nassert largest == max(nums)',
    },
    'remove-duplicates': {
      code: 'items = [3, 1, 2, 3, 4, 1, 5]\nunique_ordered = list(dict.fromkeys(items))\nprint("Original:", items)\nprint("Deduplicated:", unique_ordered)',
      out: 'Original: [3, 1, 2, 3, 4, 1, 5]\nDeduplicated: [3, 1, 2, 4, 5]',
      exp: '`dict.fromkeys()` removes duplicates in O(n) while preserving exact first-seen order.',
      tests: 'assert unique_ordered == [3, 1, 2, 4, 5]\nassert len(unique_ordered) == len(set(items))',
    },
    'check-uniqueness': {
      code: 'def all_unique(seq):\n    return len(seq) == len(set(seq))\nprint(all_unique([1, 2, 3, 4]), all_unique([1, 2, 2, 4]))',
      out: 'True False',
      exp: 'Equal lengths guarantee all elements are distinct in O(n).',
      tests: 'assert all_unique([1, 2, 3, 4]) is True\nassert all_unique([1, 2, 2, 4]) is False\nassert all_unique([]) is True',
    },
    'reverse-a-list': {
      code: 'nums = [10, 20, 30, 40, 50]\nleft, right = 0, len(nums) - 1\nwhile left < right:\n    nums[left], nums[right] = nums[right], nums[left]\n    left += 1; right -= 1\nprint("Reversed in-place:", nums)',
      out: 'Reversed in-place: [50, 40, 30, 20, 10]',
      exp: 'Two-pointer swap reverses in O(n) time and O(1) extra space.',
      tests: 'assert nums == [50, 40, 30, 20, 10], f"Expected reversed list, got {nums}"',
    },
    'count-odd-and-even-numbers': {
      code: 'nums = [1, 2, 3, 4, 5, 6, 7, 8, 9]\neven = sum(1 for n in nums if n % 2 == 0)\nodd = len(nums) - even\nprint(f"Even: {even}, Odd: {odd}")',
      out: 'Even: 4, Odd: 5',
      exp: 'Modulo `% 2 == 0` identifies even integers reliably.',
      tests: 'assert even == 4, f"Expected 4 evens, got {even}"\nassert odd == 5, f"Expected 5 odds, got {odd}"',
    },
    'subset-checking': {
      code: 'a, b = {1, 2}, {1, 2, 3, 4}\nprint("a subset of b:", a.issubset(b), "| operator:", a <= b)',
      out: 'a subset of b: True | operator: True',
      exp: 'Set subset checks run far faster than nested loops.',
      tests: 'assert a.issubset(b) is True\nassert (b <= a) is False',
    },
    'maximum-consecutive-difference': {
      code: 'nums = [1, 7, 3, 10, 2, 15]\nmax_diff = max(abs(b - a) for a, b in zip(nums, nums[1:]))\nprint("Max consecutive diff:", max_diff)',
      out: 'Max consecutive diff: 13',
      exp: 'Adjacent pair `(2, 15)` differs by 13.',
      tests: 'assert max_diff == 13, f"Expected 13, got {max_diff}"',
    },
    'merge-sorted-lists': {
      code: 'a, b = [1, 4, 7], [2, 3, 8, 9]\ni = j = 0\nmerged = []\nwhile i < len(a) and j < len(b):\n    if a[i] <= b[j]: merged.append(a[i]); i += 1\n    else: merged.append(b[j]); j += 1\nmerged.extend(a[i:]); merged.extend(b[j:])\nprint("Merged:", merged)',
      out: 'Merged: [1, 2, 3, 4, 7, 8, 9]',
      exp: 'Classic O(n + m) merge step used inside Merge Sort.',
      tests: 'assert merged == [1, 2, 3, 4, 7, 8, 9]\nassert merged == sorted(a + b)',
    },
    'rotate-lists': {
      code: 'nums = [1, 2, 3, 4, 5]\nk = 2 % len(nums)\nrotated_right = nums[-k:] + nums[:-k]\nprint("Rotated right by 2:", rotated_right)',
      out: 'Rotated right by 2: [4, 5, 1, 2, 3]',
      exp: 'Using `k % len(nums)` handles rotations larger than list length cleanly.',
      tests: 'assert rotated_right == [4, 5, 1, 2, 3], f"Unexpected rotation: {rotated_right}"',
    },
    'merge-lists-into-dictionaries': {
      code: 'keys = ["name", "role", "level"]\nvals = ["Priya", "ML Engineer", "L5"]\nprofile = dict(zip(keys, vals))\nprint(profile)',
      out: "{'name': 'Priya', 'role': 'ML Engineer', 'level': 'L5'}",
      exp: '`zip()` pairs corresponding elements cleanly.',
      tests: 'assert profile["name"] == "Priya"\nassert profile["role"] == "ML Engineer"\nassert len(profile) == 3',
    },
    'merge-dictionaries': {
      code: 'defaults = {"lr": 0.001, "epochs": 20}\noverrides = {"epochs": 50, "batch_size": 64}\nconfig = defaults | overrides\nprint(config)',
      out: "{'lr': 0.001, 'epochs': 50, 'batch_size': 64}",
      exp: 'Python 3.9+ `|` operator creates a merged dictionary without mutating inputs.',
      tests: 'assert config["epochs"] == 50\nassert config["lr"] == 0.001\nassert config["batch_size"] == 64',
    },
    'word-frequency': {
      code: 'from collections import Counter\ntext = "ai learns from data and data drives ai models".lower().split()\nprint(dict(Counter(text)))',
      out: "{'ai': 2, 'learns': 1, 'from': 1, 'data': 2, 'and': 1, 'drives': 1, 'models': 1}",
      exp: 'Direct precursor to Bag of Words vectorization in NLP.',
      tests: 'c = Counter(text)\nassert c["ai"] == 2\nassert c["data"] == 2\nassert c["models"] == 1',
    },
    'palindromic-tuple': {
      code: 'def is_palindrome(t):\n    return t == t[::-1]\nprint((1, 2, 3, 2, 1), "->", is_palindrome((1, 2, 3, 2, 1)))\nprint((1, 2, 3), "->", is_palindrome((1, 2, 3)))',
      out: '(1, 2, 3, 2, 1) -> True\n(1, 2, 3) -> False',
      exp: 'Slice reversal `[::-1]` reads elements symmetrically.',
      tests: 'assert is_palindrome((1, 2, 3, 2, 1)) is True\nassert is_palindrome((1, 2, 3)) is False\nassert is_palindrome(()) is True',
    },
    'merge-dictionaries-common-keys': {
      code: 'd1 = {"a": 10, "b": 20}\nd2 = {"b": 5, "c": 15}\nmerged = {}\nfor d in (d1, d2):\n    for k, v in d.items():\n        merged[k] = merged.get(k, 0) + v\nprint(merged)',
      out: "{'a': 10, 'b': 25, 'c': 15}",
      exp: 'Shared key `"b"` is summed cleanly (`20 + 5 = 25`).',
      tests: 'assert merged == {"a": 10, "b": 25, "c": 15}',
    },
  };
  if (dsSnippets[slug]) {
    const s = dsSnippets[slug];
    return {
      hasCode: true,
      example: {
        title: `${title} — Runnable Python Solution`,
        filename: `${slug.replace(/-/g, '_')}.py`,
        code: s.code,
        tests: s.tests,
        lineByLine: [
          { line: s.code.split('\n')[0], explanation: 'Sets up clear sample input data to test the logic.' },
          { line: s.code.split('\n').slice(-1)[0], explanation: 'Prints the final result for instant verification.' },
        ],
        expectedOutput: s.out,
        outputExplanation: s.exp,
      },
    };
  }

  // Remaining Function Practice auto-checks (area-of-a-rectangle & distance-covered)
  if (slug === 'area-of-rectangle') {
    return {
      hasCode: true,
      example: {
        title: 'Area of a Rectangle — Python Practice',
        filename: 'area_rectangle.py',
        code: 'def area_of_rectangle(length: float, width: float) -> float:\n    if length < 0 or width < 0:\n        raise ValueError("Dimensions cannot be negative")\n    return length * width\n\nprint("Area(8, 5):", area_of_rectangle(8, 5))\nprint("Area(3.5, 4):", area_of_rectangle(3.5, 4))',
        tests: 'assert area_of_rectangle(8, 5) == 40\nassert area_of_rectangle(3.5, 4) == 14.0\nassert area_of_rectangle(0, 10) == 0',
        lineByLine: [
          { line: 'if length < 0 or width < 0:', explanation: 'Guards against impossible negative side lengths.' },
          { line: 'return length * width', explanation: 'Computes area cleanly for ints or floats.' },
        ],
        expectedOutput: 'Area(8, 5): 40\nArea(3.5, 4): 14.0',
        outputExplanation: 'Returns the exact product of length and width with input validation.',
      },
    };
  }
  if (slug === 'distance-covered-by-vehicle') {
    return {
      hasCode: true,
      example: {
        title: 'Distance Covered by a Vehicle — Python Practice',
        filename: 'distance_vehicle.py',
        code: 'def distance_covered(speed_kmh: float, time_hours: float) -> float:\n    if speed_kmh < 0 or time_hours < 0:\n        raise ValueError("Speed and time must be non-negative")\n    return speed_kmh * time_hours\n\nprint("60 km/h for 2.5h:", distance_covered(60, 2.5), "km")',
        tests: 'assert distance_covered(60, 2.5) == 150.0\nassert distance_covered(0, 5) == 0\nassert distance_covered(80, 1.5) == 120.0',
        lineByLine: [
          { line: 'return speed_kmh * time_hours', explanation: 'Applies d = v × t with matching units (km/h × h = km).' },
        ],
        expectedOutput: '60 km/h for 2.5h: 150.0 km',
        outputExplanation: 'Constant-speed motion multiplies speed by elapsed time.',
      },
    };
  }

  // 3. Verified formula-specific Python implementation
  if (formulas.length > 0 && ref.subtopic.language !== 'Conceptual') {
    const f = formulas[0];
    return {
      hasCode: true,
      example: {
        title: `${f.title} — Python Verification`,
        filename: `${slug.replace(/-/g, '_')}.py`,
        code: `# ${title}\n# Formula: ${f.title}\n\n${f.pythonSnippet}`,
        lineByLine: [
          { line: `# Formula: ${f.title}`, explanation: f.purpose },
          { line: f.pythonSnippet.split('\n')[0] || '', explanation: 'Sets up sample values matching the worked example.' },
          { line: f.pythonSnippet.split('\n').slice(-1)[0] || '', explanation: 'Prints the verified result.' },
        ],
        expectedOutput: f.expectedResult,
        outputExplanation: `Matches the worked calculation for ${f.title}. Edit the values and click Run Code to experiment.`,
      },
    };
  }

  // 4. Genuine SQLite3 runnable example for Python SQLite3 section
  if (ref.section.slug === 'sqlite3' && slug !== 'database-fundamentals') {
    return {
      hasCode: true,
      example: {
        title: `${title} — SQLite3 in Python`,
        filename: `${slug.replace(/-/g, '_')}.py`,
        code: `import sqlite3\n\nwith sqlite3.connect(":memory:") as conn:\n    cur = conn.cursor()\n    cur.execute("CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT, score REAL)")\n    cur.executemany(\n        "INSERT INTO students (name, score) VALUES (?, ?)",\n        [("Aarav", 92.5), ("Meera", 88.0), ("Kabir", 95.0)],\n    )\n    rows = cur.execute("SELECT name, score FROM students ORDER BY score DESC").fetchall()\n\nfor name, score in rows:\n    print(f"{name}: {score}")`,
        lineByLine: [
          { line: 'sqlite3.connect(":memory:")', explanation: 'Creates a fast temporary SQLite database in RAM.' },
          { line: 'VALUES (?, ?)', explanation: 'Parameterized placeholders prevent SQL injection safely.' },
          { line: 'ORDER BY score DESC', explanation: 'Returns ranked records cleanly.' },
        ],
        expectedOutput: `Kabir: 95.0\nAarav: 92.5\nMeera: 88.0`,
        outputExplanation: 'Runs directly inside the browser via Pyodide’s built-in `sqlite3` module.',
      },
    };
  }

  // 5. Conceptual / un-scripted setup / theory lessons cleanly HIDE the code editor!
  // Never dump duplicate fake `class Config:` or `key_concepts = [...]` boilerplate.
  return { hasCode: false, example: emptyExample };
}

function getModuleAnalogy(mod: ModuleSlug, title: string): string {
  switch (mod) {
    case 'start-here':
      return `${title} is like learning the layout of a kitchen before cooking your first meal — once you see where the tools live, everything feels calm and easy.`;
    case 'python':
      return `Learning ${title} is like organizing a chef’s kitchen — clear labels, reusable tools, and clean steps let you build complex software without chaos.`;
    case 'statistics':
      return `Think of ${title} like tasting one spoonful of soup to judge the whole pot — done properly, it reveals truth without checking every single drop.`;
    case 'machine-learning':
      return `${title} works like an experienced doctor who learns patterns from past cases, avoids memorizing noise, and applies sound judgment to new patients.`;
    case 'mlops':
      return `${title} is like running a commercial kitchen instead of cooking once at home — repeatability, hygiene checks, monitoring, and fast recovery matter most.`;
    case 'nlp':
      return `${title} teaches computers to read human language the way a sharp editor highlights meaning, tone, and structure inside messy text.`;
    case 'deep-learning':
      return `${title} mirrors teams of visual and reasoning specialists passing refined summaries upward — turning raw pixels or words into understanding.`;
    case 'rag':
      return `${title} turns an LLM from a closed-book solo thinker into a connected team member that looks up fresh documents and calls verified tools.`;
    case 'genai':
      return `${title} equips a talented writer with searchable libraries, tool adapters, structured templates, and production safety rails.`;
    case 'agentic-ai':
      return `${title} operates like a coordinated team following a clear flowchart — checking results at every step, looping when needed, and pausing for human sign-off.`;
    case 'mcp':
      return `${title} works like USB-C for AI apps — one universal connector letting any assistant, IDE, or agent plug into tools and data cleanly.`;
    case 'llm-finetune':
      return `${title} works like specializing a brilliant university graduate for your exact industry — keep their broad knowledge frozen and adapt focused skills efficiently.`;
  }
}

export function getLessonContent(ref: FlatLessonRef): LessonContent {
  const bespoke = BESPOKE_LESSONS[ref.key];
  if (bespoke) return bespoke;

  const { module, subtopic } = ref;
  const def = TOPIC_DEFINITIONS[ref.key];
  const formulas = pickFormulas(ref);
  const diagramKind = pickDiagram(ref);
  const { hasCode, example: codeExample } = resolveCodeExample(ref, formulas);
  const kwText = subtopic.keywords.join(', ');

  const cleanDefinition = def
    ? def.definition
    : `${subtopic.title} is a core concept in ${module.shortTitle}: ${subtopic.shortDesc}`;

  const cleanSimple = def
    ? def.simpleWords
    : subtopic.shortDesc;

  const cleanWhyBullets = def?.whyItMatters ?? [
    `Core foundation: Essential for building dependable ${module.shortTitle.toLowerCase()} workflows around ${subtopic.keywords[0] || subtopic.title.toLowerCase()}.`,
    `Practical reliability: Helps prevent subtle bugs, misleading outputs, and unnecessary complexity.`,
    `Interview value: Frequently tested during technical walkthroughs and architecture discussions.`,
  ];

  const cleanAnalogy = def?.analogy ?? getModuleAnalogy(module.slug, subtopic.title);
  const cleanApps = def?.applications ?? [
    `Building dependable ${module.shortTitle} pipelines involving ${subtopic.keywords[0] || 'real data'}.`,
    `Debugging, testing, and improving real-world projects cleanly.`,
    `Explaining design trade-offs clearly during technical reviews and interviews.`,
  ];

  return {
    slug: subtopic.slug,
    moduleSlug: module.slug,
    sectionNumber: ref.section.number,
    sectionSlug: ref.section.slug,
    title: subtopic.title,
    subtitle: subtopic.shortDesc,
    difficulty: subtopic.difficulty,
    readTimeMinutes: subtopic.readTimeMinutes,
    keywords: subtopic.keywords,
    objectives: [
      `Define ${subtopic.title} clearly in plain English.`,
      `Understand how ${kwText} work together in practice.`,
      `Apply ${subtopic.title} safely with concrete examples and exercises.`,
      `Spot common mistakes and explain trade-offs confidently in interviews.`,
    ],
    introduction: cleanDefinition,
    simpleExplanation: cleanSimple,
    whyImportant: cleanWhyBullets.join(' '),
    whyBullets: cleanWhyBullets,
    analogy: cleanAnalogy,
    realWorldApplications: cleanApps,
    conceptualSteps: [
      { title: 'Start with the goal', detail: `Identify the exact task ${subtopic.title} simplifies or solves.` },
      { title: 'Understand the building blocks', detail: `Learn how ${kwText} fit together cleanly.` },
      { title: 'Walk through a real example', detail: 'Trace concrete inputs, transformations, and expected outputs before memorizing syntax.' },
      { title: 'Verify edge cases', detail: 'Check assumptions, missing or malformed inputs, and failure recovery.' },
    ],
    mathIntuition:
      formulas.length > 0
        ? `Below are the exact mathematical formula(s) governing ${subtopic.title}, complete with symbol definitions, worked numbers, Python verification, and common calculation mistakes.`
        : `${subtopic.title} focuses on conceptual structure and engineering workflow rather than heavy equations. Study the step-by-step flow and practical example below.`,
    formulas,
    workedExamples: [
      {
        title: `Practical Walkthrough: ${subtopic.title}`,
        problem: `Apply ${subtopic.title} cleanly to a realistic scenario using ${kwText}.`,
        steps: [
          'Inspect inputs and verify prerequisites and environment setup.',
          formulas.length > 0
            ? `Plug values carefully into ${formulas[0].title}: ${formulas[0].workedExample}`
            : `Execute the core workflow step-by-step focusing on ${subtopic.keywords[0] || subtopic.title.toLowerCase()}.`,
          'Confirm outputs match expectations and handle boundary inputs cleanly.',
        ],
        result:
          formulas.length > 0
            ? formulas[0].expectedResult
            : `A clean, reproducible implementation of ${subtopic.title}.`,
      },
    ],
    hasCodeExample: hasCode,
    codeExample,
    diagram: {
      kind: diagramKind,
      title: `${subtopic.title} — Visual Architecture`,
      caption: `How ${subtopic.title} connects inputs, processing steps, and outputs cleanly.`,
    },
    advantages: [
      `Gives you a repeatable, structured approach for ${subtopic.keywords[0] || subtopic.title.toLowerCase()}.`,
      `Transfers directly to production ${module.shortTitle} projects.`,
      `Reduces trial-and-error debugging by clarifying core mental models.`,
    ],
    disadvantages: [
      `Applying ${subtopic.title} without checking assumptions can introduce subtle errors.`,
      `Edge cases often require validation, timeouts, or monitoring.`,
    ],
    whenToUse: [
      `Whenever building or debugging ${module.shortTitle} workflows involving ${kwText}.`,
      `As a clean baseline before adding extra abstraction or complexity.`,
    ],
    whenNotToUse: [
      `When required setup, clean inputs, or validation checks are missing.`,
      `When a simpler native built-in already meets requirements reliably.`,
    ],
    comparisons: [
      {
        concept: `${subtopic.title} vs Ad-Hoc Workarounds`,
        thisTopic: `Structured, repeatable practice using ${kwText}.`,
        relatedTopic: 'Unvalidated one-off scripts without clear contracts.',
        whenToPrefer: `Prefer ${subtopic.title} for maintainable production systems.`,
      },
    ],
    commonMistakes: [
      {
        mistake: `Memorizing the definition of ${subtopic.title} without running an example.`,
        fix: 'Trace and modify the code example, predicting output before running.',
      },
      {
        mistake: 'Skipping boundary checks (empty values, missing keys, invalid types).',
        fix: 'Add explicit validation and test at least one failure case.',
      },
    ],
    bestPractices: [
      `Document key parameters, schemas, and assumptions clearly.`,
      'Keep code modular, readable, and reproducible.',
      'Measure outcomes against a simple baseline before optimizing.',
    ],
    exercises: [
      {
        title: 'Explain in Plain English',
        prompt: `Summarize ${subtopic.title} in two sentences for someone new to ${module.shortTitle}.`,
        hint: `Include a concrete example using ${subtopic.keywords[0] || subtopic.title}.`,
        solutionExplanation: `A great explanation states what ${subtopic.title} is, why it matters, and one real-world use case.`,
      },
      {
        title: 'Experiment & Verify',
        prompt: 'Modify at least two inputs in the code snippet, predict the output mentally first, and compare.',
        hint: 'Check boundary and empty inputs too.',
        solutionExplanation: 'Testing predictions actively cements intuition far faster than passive reading.',
      },
      {
        title: 'Spot a Failure Mode',
        prompt: `Name one edge case where ${subtopic.title} could fail and how to guard against it.`,
        hint: 'Think about missing data, wrong types, timeouts, or scale.',
        solutionExplanation: 'Explicit guards turn conceptual knowledge into production engineering judgment.',
      },
    ],
    homework: [
      {
        level: 'Beginner',
        tasks: [
          {
            question: `Define ${subtopic.title} in your own words and list 3 key terms related to it.`,
            hint: `Focus on: ${kwText}.`,
            answer: `${cleanDefinition}`,
          },
          {
            question: `Give one real-world app or workflow where ${subtopic.title} is used.`,
            hint: 'Think about search, support bots, analytics, or automation.',
            answer: cleanApps[0],
          },
        ],
      },
      {
        level: 'Intermediate',
        tasks: [
          {
            question: `Describe the input → processing → output flow of ${subtopic.title}.`,
            hint: 'Use 3–4 short numbered steps.',
            answer: `Inputs are validated first, transformed using ${subtopic.keywords[0] || subtopic.title.toLowerCase()}, and verified before passing downstream.`,
          },
        ],
      },
      {
        level: 'Advanced',
        tasks: [
          {
            question: `Design a quick experiment comparing ${subtopic.title} against an alternative approach. What metric would you measure?`,
            hint: 'Balance quality/accuracy with latency, cost, and simplicity.',
            answer: 'Keep all other steps identical, evaluate on the same test set, and compare accuracy, latency, and maintenance cost.',
          },
        ],
      },
    ],
    fillInBlanks: [
      {
        sentence: `${subtopic.title} is a core concept covered in the _____ track.`,
        answer: module.shortTitle,
        hint: 'Check the module name in the breadcrumb.',
      },
      {
        sentence: `A primary keyword associated with ${subtopic.title} is _____.`,
        answer: subtopic.keywords[0] || subtopic.title,
        hint: `One of: ${kwText}.`,
      },
    ],
    miniProject:
      subtopic.difficulty !== 'Beginner'
        ? {
            title: `Applied ${subtopic.title} Mini-Lab`,
            goal: `Build a small, clean, reproducible artifact applying ${subtopic.title}.`,
            steps: [
              'Start with a tiny, realistic sample input.',
              `Implement and document the core ${subtopic.title} step cleanly.`,
              'Test two edge cases and capture key observations.',
            ],
            deliverable: `A clean runnable script or notebook demonstrating ${subtopic.title}.`,
          }
        : undefined,
    mcqs: [
      {
        question: `Which statement accurately defines ${subtopic.title}?`,
        options: [
          subtopic.shortDesc,
          'It replaces all testing and validation automatically',
          'It only applies to physical hardware drivers',
          'It cannot be evaluated or debugged',
        ],
        correctIndex: 0,
        explanation: `${cleanDefinition}`,
      },
      {
        question: `Which group of terms is most closely tied to ${subtopic.title}?`,
        options: [kwText, 'CSS grid flexbox animations', 'BIOS boot sectors', 'Bluetooth audio codecs'],
        correctIndex: 0,
        explanation: `Key terms: ${kwText}.`,
      },
      {
        question: 'What is the safest habit before trusting a new pipeline step?',
        options: ['Skip checks', 'Test with concrete examples and edge cases', 'Hardcode outputs', 'Ignore errors'],
        correctIndex: 1,
        explanation: 'Always verify assumptions and boundary cases empirically.',
      },
      {
        question: `Which track teaches ${subtopic.title}?`,
        options: [module.title, 'Computer Graphics Hardware', 'Embedded Assembly', 'Compiler Lexing'],
        correctIndex: 0,
        explanation: `${subtopic.title} is part of ${module.title}.`,
      },
      {
        question: 'When should you prefer a simple baseline first?',
        options: ['Never', 'To establish a measurable benchmark before adding complexity', 'Only when data is missing', 'Ignore baselines'],
        correctIndex: 1,
        explanation: 'Clear baselines tell you whether extra complexity genuinely helps.',
      },
    ],
    interviewQuestions: [
      {
        question: `How would you define ${subtopic.title} clearly in under 60 seconds?`,
        answer: `${cleanDefinition}`,
        tip: 'Follow your crisp definition with one concrete real-world example.',
      },
      {
        question: `What common mistake do teams make with ${subtopic.title}?`,
        answer: 'Skipping boundary checks, failing to validate inputs, or adopting complexity without measuring a simple baseline.',
        tip: 'Mention how you catch it early via automated tests or monitoring.',
      },
      {
        question: `How do you measure whether ${subtopic.title} improved your system?`,
        answer: 'Compare before and after on identical evaluation cases using task accuracy, latency, cost, and maintainability.',
        tip: 'Always connect engineering choices to measurable outcomes.',
      },
    ],
    summary: [
      cleanDefinition,
      `Key concepts: ${kwText}.`,
      'Validate edge cases, test hands-on, and compare against simple baselines.',
    ],
  };
}
