import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const GENAI_CORE_LESSONS: Record<string, LessonContent> = {
  'genai/peft-lora-qlora': defineLesson({
    slug: 'peft-lora-qlora',
    moduleSlug: 'genai',
    sectionNumber: 82,
    sectionSlug: 'fine-tuning-llms',
    title: 'Fine-Tuning, PEFT, LoRA & QLoRA',
    subtitle: 'Adapt 7B–70B LLMs on a single consumer GPU by training under 1% of parameters.',
    difficulty: 'Advanced',
    readTimeMinutes: 13,
    keywords: ['PEFT', 'LoRA', 'QLoRA', '4-bit', 'quantization', 'fine-tuning'],
    objectives: [
      'Explain why full fine-tuning of billion-parameter LLMs exhausts GPU memory.',
      'Calculate exact parameter savings using LoRA low-rank matrices `W = W₀ + (α/r)BA`.',
      'Distinguish LoRA from QLoRA (4-bit NF4 base weights + double quantization + paged optimizers).',
    ],
    introduction:
      'Updating every weight of a 7B-parameter model requires storing weights, gradients, and Adam optimizer states — easily 80–112 GB of GPU VRAM! **LoRA (Low-Rank Adaptation)** freezes the giant pretrained model and injects tiny trainable adapter matrices, slashing memory drastically while keeping strong task accuracy.',
    simpleExplanation:
      'Instead of rewriting an entire 1,000-page encyclopedia to teach a niche topic, LoRA clips a tiny 5-page sticky note booklet onto the side. The encyclopedia stays untouched, and you can swap different sticky booklets for different tasks!',
    whyImportant:
      'Makes custom domain fine-tuning (Meta Llama, Mistral, Qwen) affordable for startups, researchers, and students running on a single Colab T4 or consumer RTX GPU.',
    analogy: 'Tuning a race car with removable suspension shims instead of forging a brand-new engine block for every track.',
    realWorldApplications: [
      'Customizing Llama for strict legal/medical JSON extraction.',
      'Teaching domain terminology, tone, or SQL dialect formats.',
      'Serving dozens of tenant-specific adapters over one shared base model in vLLM.',
    ],
    conceptualSteps: [
      { title: 'Freeze base weights W₀', detail: 'Pretrained LLM parameters require zero gradients or optimizer states.' },
      { title: 'Inject low-rank adapters A & B', detail: 'Initialize A randomly and B = 0 so initial ΔW = 0 (preserves pretrained quality at step 0!).' },
      { title: 'Add 4-bit quantization (QLoRA)', detail: 'Store frozen W₀ in 4-bit NormalFloat (NF4) while computing adapter updates in BF16/FP16.' },
      { title: 'Merge or serve dynamically', detail: 'Add `(α/r)BA` back into `W₀` with zero extra inference latency, or hot-swap adapters per tenant.' },
    ],
    mathIntuition:
      'Weight updates during task adaptation have low intrinsic rank. Factoring a `d × k` matrix into `(d × r) · (r × k)` shrinks trainable params from `d·k` down to `r·(d+k)` — often < 0.5%!',
    formulas: [FORMULAS.lora],
    workedExamples: [
      {
        title: 'Parameter Reduction on a 4096×4096 Projection',
        problem: 'Compare full fine-tuning vs LoRA with rank `r = 8` and `r = 16`.',
        steps: [
          'Full params = 4096 × 4096 = 16,777,216.',
          'LoRA r=8 = 8 × (4096 + 4096) = 65,536 (0.39%).',
          'LoRA r=16 = 16 × (4096 + 4096) = 131,072 (0.78%).',
        ],
        result: 'Over 99% fewer trainable parameters!',
      },
    ],
    codeExample: {
      title: 'LoRA Parameter Savings & VRAM Calculator',
      filename: 'lora_calculator.py',
      code: `def lora_stats(d: int, k: int, r: int, num_layers: int = 32):
    full_per_layer = d * k
    lora_per_layer = r * (d + k)
    total_full = full_per_layer * num_layers
    total_lora = lora_per_layer * num_layers
    pct = 100.0 * total_lora / total_full
    # Rough memory (bytes): FP16 full weights vs 4-bit QLoRA base weights
    fp16_gb = (total_full * 2) / (1024 ** 3)
    nf4_gb = (total_full * 0.5) / (1024 ** 3)
    print(f"rank={r:>2} | Full={total_full:>11,} | LoRA={total_lora:>9,} ({pct:.2f}%) | base FP16={fp16_gb:.2f}GB -> QLoRA 4-bit={nf4_gb:.2f}GB")

for r in [4, 8, 16, 32]:
    lora_stats(4096, 4096, r, num_layers=32)`,
      lineByLine: [
        { line: 'lora_per_layer = r * (d + k)', explanation: 'Parameters in matrix A (r×k) plus matrix B (d×r).' },
        { line: 'total_full * 0.5 / 1024**3', explanation: '4-bit quantization uses 0.5 bytes per parameter instead of 2 bytes (FP16).' },
      ],
      expectedOutput: `rank= 4 | Full=536,870,912 | LoRA=1,048,576 (0.20%) | base FP16=1.00GB -> QLoRA 4-bit=0.25GB
rank= 8 | Full=536,870,912 | LoRA=2,097,152 (0.39%) | base FP16=1.00GB -> QLoRA 4-bit=0.25GB
rank=16 | Full=536,870,912 | LoRA=4,194,304 (0.78%) | base FP16=1.00GB -> QLoRA 4-bit=0.25GB
rank=32 | Full=536,870,912 | LoRA=8,388,608 (1.56%) | base FP16=1.00GB -> QLoRA 4-bit=0.25GB`,
      outputExplanation: 'Across 32 layers, rank-8 LoRA trains just 0.39% of weights, and 4-bit quantization cuts base weight storage by 4×!',
    },
    diagram: { kind: 'lora-adapter', title: 'LoRA Low-Rank Adapter Architecture', caption: 'Frozen pretrained W₀ runs in parallel with tiny trainable matrices A (r×k) and B (d×r) scaled by α/r.' },
    advantages: ['Huge VRAM savings — enables fine-tuning on single GPUs.', 'Zero extra inference latency once merged into W₀.', 'Tiny adapter checkpoints (10s of MBs vs 14 GB full models).'],
    disadvantages: ['Can still memorize/overfit small noisy datasets if LR/rank are poorly tuned.', 'Not ideal for injecting huge amounts of fresh daily facts (use RAG instead!).'],
    whenToUse: ['Teaching consistent JSON format, style, classification, or domain reasoning when prompting + RAG fall short.'],
    whenNotToUse: ['When proprietary documents change weekly (prefer RAG).'],
    comparisons: [{ concept: 'LoRA vs QLoRA', thisTopic: 'FP16/BF16 frozen base + low-rank adapters.', relatedTopic: '4-bit NF4 frozen base + low-rank adapters.', whenToPrefer: 'QLoRA when VRAM is tight; LoRA when you have abundant GPU memory for max speed.' }],
    commonMistakes: [{ mistake: 'Initializing both A and B to non-zero noise', fix: 'Always initialize B = 0 so training starts cleanly from the exact pretrained model.' }],
    bestPractices: ['Apply LoRA to all attention + MLP linear layers for best quality.', 'Keep a clean held-out validation set to detect catastrophic forgetting.'],
    exercises: [
      { title: 'Compare Rank 64', prompt: 'Add `r=64` to the loop and see trainable percentage.', hint: 'Linear in `r`.', solutionExplanation: 'Doubling rank doubles trainable adapter parameters (~3.12%).' },
      { title: 'Target Modules Check', prompt: 'Name the 4 attention projection layers usually adapted by LoRA.', hint: 'Q, K, V, O.', solutionExplanation: '`q_proj, k_proj, v_proj, o_proj`.' },
      { title: 'RAG vs Fine-Tuning Call', prompt: 'Decide: live stock ticker Q&A vs teaching strict SQL dialect format.', hint: 'Fresh facts vs behavior.', solutionExplanation: 'RAG/Tool calling for live prices; LoRA fine-tuning for strict SQL dialect output.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What do PEFT, LoRA, and QLoRA stand for?', hint: 'Parameter-Efficient, Low-Rank, Quantized.', answer: 'Parameter-Efficient Fine-Tuning; Low-Rank Adaptation; Quantized Low-Rank Adaptation.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why is matrix B initialized to zero in LoRA?', hint: 'Check `ΔW = BA` at step 0.', answer: 'Ensures `ΔW = 0` at initialization so training starts smoothly from the unmodified pretrained weights.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain the three innovations of the QLoRA paper.', hint: 'NF4, DQ, PO.', answer: '4-bit NormalFloat (NF4) quantization, Double Quantization (quantizing quantization constants), and Paged Optimizers (offloading spikes to CPU RAM).' }] },
    ],
    fillInBlanks: [
      { sentence: 'LoRA updates weights via two small low-rank matrices scaled by `α / _____`.', answer: 'r', hint: 'Rank.' },
      { sentence: 'QLoRA stores frozen base weights using _____-bit NF4 precision.', answer: '4', hint: 'Half a byte per weight.' },
    ],
    mcqs: [
      { question: 'Why is matrix B initialized to zeros in LoRA?', options: ['Saves disk', 'Starts with ΔW = 0 preserving base model', 'Skips backprop', 'Required by Python'], correctIndex: 1, explanation: 'Avoids corrupting pretrained representations at step 0.' },
      { question: 'What does QLoRA add on top of LoRA?', options: ['Removes attention', '4-bit quantized frozen base weights', 'Doubles parameters', 'Disables GPU'], correctIndex: 1, explanation: 'Slashes base VRAM ~4× while keeping FP16/BF16 adapter updates.' },
      { question: 'After training, LoRA adapters can be merged into W₀ resulting in:', options: ['2× slower inference', 'Zero extra inference latency', 'Larger token count', 'No output'], correctIndex: 1, explanation: 'Matrix addition `W₀ + (α/r)BA` yields one normal weight matrix.' },
      { question: 'When should you prefer RAG over LoRA fine-tuning?', options: ['Frequently changing factual documents needing citations', 'Teaching concise tone', 'Enforcing output formatting', 'Reducing model size'], correctIndex: 0, explanation: 'RAG handles freshness and provenance cleanly.' },
      { question: 'For a 4096×4096 matrix with r=8, LoRA trains roughly what % of params?', options: ['50%', '25%', '0.39%', '10%'], correctIndex: 2, explanation: '65,536 / 16,777,216 ≈ 0.39%.' },
    ],
    interviewQuestions: [
      { question: 'Does merging a LoRA adapter add inference latency?', answer: 'No — `W_merged = W₀ + (α/r)BA` is precomputed once, leaving inference FLOPs identical to the base model. Only unmerged multi-tenant dynamic adapter routing adds slight overhead.', tip: 'Crisp systems detail!' },
      { question: 'How do you choose rank `r` and `alpha`?', answer: 'Common strong baseline is `r=8` or `r=16` with `alpha = 2 * r`. Higher rank captures richer adaptations on large datasets; lower rank regularizes small datasets.', tip: 'Practical recipe interviewers love.' },
      { question: 'Explain catastrophic forgetting during fine-tuning.', answer: 'Over-updating on narrow data degrades general reasoning and instruction following. Mitigate by mixing replay/general examples, keeping LR low, and early stopping on general benchmarks.', tip: 'Great production ML answer.' },
    ],
    summary: ['LoRA freezes W₀ and trains tiny low-rank A & B (<1% params).', 'QLoRA adds 4-bit NF4 base storage for single-GPU fine-tuning.', 'Merge adapters for zero-latency serving; choose RAG for live facts.'],
  }),
};
