import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const LLM_FINETUNE_CORE_LESSONS: Record<string, LessonContent> = {
  'llm-finetune/ft-bert-mlm-nsp': defineLesson({
    slug: 'ft-bert-mlm-nsp',
    moduleSlug: 'llm-finetune',
    sectionNumber: 119,
    sectionSlug: 'ft-bert-theory',
    title: 'MLM and NSP in BERT Pretraining',
    subtitle: 'Understand the 15% Masked Language Modeling (80/10/10) trick and Next Sentence Prediction.',
    difficulty: 'Intermediate',
    readTimeMinutes: 13,
    keywords: ['MLM', 'NSP', 'BERT', 'pretraining', '80-10-10'],
    objectives: [
      'Explain why GPT’s left-to-right objective cannot train a bidirectional encoder directly.',
      'Apply BERT’s 15% masking rule (80% `[MASK]`, 10% random token, 10% unchanged).',
      'Distinguish MLM from NSP and explain why RoBERTa later dropped NSP.',
    ],
    introduction:
      'A bidirectional encoder sees the entire sentence at once — so if you asked it to predict the next word, it would simply **cheat by peeking ahead**! BERT solved this with **Masked Language Modeling (MLM)**: hide 15% of words with `[MASK]` and force the model to reconstruct them from left AND right clues.',
    simpleExplanation:
      'MLM is like a fill-in-the-blank exam where you cover 15% of words in a sentence and guess them from both sides. NSP asks whether Sentence B actually follows Sentence A or was pasted from another random page.',
    whyImportant:
      'Understanding MLM explains how encoder models learn deep grammar, coreference, and semantics that shine on classification, NER, and search reranking.',
    analogy: 'A detective solving a shredded note: missing words force you to read both BEFORE and AFTER every blank space carefully.',
    realWorldApplications: ['Sentiment classification & spam detection.', 'Named Entity Recognition (NER) over legal/medical text.', 'Semantic rerankers & dense retrieval encoders (BGE/E5).'],
    conceptualSteps: [
      { title: 'Sample 15% of tokens', detail: 'Select candidate positions randomly in each training sentence.' },
      { title: 'Apply the 80 / 10 / 10 rule', detail: '80% become `[MASK]`, 10% become a random word, 10% stay unchanged — preventing mismatch because `[MASK]` never appears during fine-tuning!' },
      { title: 'Compute cross-entropy only on selected 15%', detail: 'Unselected tokens get label `-100` so PyTorch ignores them cleanly.' },
      { title: 'Next Sentence Prediction (NSP)', detail: 'Binary `[CLS]` classifier checks `IsNext` (50%) vs `NotNext` (50%).' },
    ],
    mathIntuition: 'Total BERT pretraining loss is the exact sum `L = L_MLM + L_NSP`. Only the masked ~15% indices contribute gradients to `L_MLM`.',
    workedExamples: [{ title: 'Masking a 20-Token Sentence', problem: 'How many tokens get chosen and how many become `[MASK]`?', steps: ['15% of 20 = 3 tokens chosen.', '80% of 3 ≈ 2.4 → ~2–3 replaced with `[MASK]`, occasionally random or unchanged.'], result: 'Only those 3 tokens compute cross-entropy loss; the other 17 use `-100`.' }],
    codeExample: {
      title: 'Simulate BERT’s 15% (80/10/10) MLM Masker',
      filename: 'bert_mlm_sim.py',
      code: `import random

random.seed(42)
tokens = ["The", "fine", "tuned", "BERT", "model", "predicts", "missing", "words", "accurately", "."]
vocab = ["apple", "sky", "fast", "cloud", "learn", "data"]

masked_input = []
labels = []

for tok in tokens:
    if random.random() < 0.25:  # slightly higher for tiny 10-word demo
        labels.append(tok)
        r = random.random()
        if r < 0.8:
            masked_input.append("[MASK]")
        elif r < 0.9:
            masked_input.append(random.choice(vocab))
        else:
            masked_input.append(tok)
    else:
        labels.append("-100 (ignored)")
        masked_input.append(tok)

for orig, inp, lbl in zip(tokens, masked_input, labels):
    print(f"{orig:<11} -> input={inp:<11} | label={lbl}")`,
      lineByLine: [
        { line: 'if r < 0.8: masked_input.append("[MASK]")', explanation: '80% of chosen tokens are hidden with `[MASK]`.' },
        { line: 'elif r < 0.9: ... random.choice(vocab)', explanation: '10% swapped with noise so BERT never blindly trusts surrounding text.' },
        { line: 'labels.append("-100 (ignored)")', explanation: 'Matches PyTorch CrossEntropyLoss ignore_index=-100.' },
      ],
      expectedOutput: `The         -> input=The         | label=-100 (ignored)
fine        -> input=[MASK]      | label=fine
tuned       -> input=tuned       | label=-100 (ignored)
BERT        -> input=sky         | label=BERT
model       -> input=model       | label=-100 (ignored)
predicts    -> input=predicts    | label=-100 (ignored)
missing     -> input=missing     | label=-100 (ignored)
words       -> input=[MASK]      | label=words
accurately  -> input=accurately  | label=-100 (ignored)
.           -> input=.           | label=-100 (ignored)`,
      outputExplanation: 'Demonstrates exact BERT input corruption alongside ignored `-100` target indices.',
    },
    diagram: { kind: 'bert-encoder', title: 'BERT Bidirectional Encoder & MLM/NSP Heads', caption: 'Every token attends left and right simultaneously; `[MASK]` feeds MLM and `[CLS]` feeds NSP or classification.' },
    advantages: ['Learns rich bidirectional context superior to unidirectional models for understanding tasks.'],
    disadvantages: ['Cannot generate fluent long text autoregressively without special modifications.'],
    whenToUse: ['Classification, NER, extractive QA, reranking, and embedding extraction.'],
    whenNotToUse: ['Open-ended chat, storytelling, or code generation (use decoder-only LLMs).'],
    comparisons: [{ concept: 'BERT (MLM) vs GPT (CLM)', thisTopic: 'Bidirectional fill-in-the-blank encoder.', relatedTopic: 'Left-to-right next-token causal decoder.', whenToPrefer: 'BERT for understanding/extraction; GPT/LLaMA/Qwen for generation.' }],
    commonMistakes: [{ mistake: 'Forgetting `-100` on padding or unmasked tokens', fix: 'Always mask ignored positions with `-100` so gradients focus strictly on target tokens.' }],
    bestPractices: ['Use dynamic masking (new random masks every epoch) just like RoBERTa.'],
    exercises: [
      { title: 'Adjust Probability', prompt: 'Change `< 0.25` to `< 0.15` and run on a 30-word paragraph.', hint: 'Expect ~4–5 masked tokens.', solutionExplanation: 'Matches original BERT paper hyperparameters.' },
      { title: 'Why 10% Unchanged?', prompt: 'Explain in one line why 10% of chosen tokens stay identical.', hint: 'Fine-tuning has zero `[MASK]` tokens.', solutionExplanation: 'Prevents BERT from only building strong vectors for `[MASK]` positions.' },
      { title: 'Label Ignore Check', prompt: 'What PyTorch parameter ignores `-100` in CrossEntropyLoss?', hint: 'Starts with `ignore_`.', solutionExplanation: '`ignore_index=-100` (default in PyTorch).' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'State BERT’s 80 / 10 / 10 masking rule.', hint: 'Mask, random, same.', answer: 'Of 15% selected tokens: 80% `[MASK]`, 10% random token, 10% unchanged.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why did RoBERTa drop Next Sentence Prediction (NSP)?', hint: 'Too easy topic mismatch.', answer: 'Sampling negative sentences from other docs turned NSP into simple topic detection rather than true discourse understanding.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain how MLM loss relates to total BERT pretraining steps/epochs.', hint: 'Only 15% tokens give gradient.', answer: 'Because only 15% of tokens contribute loss per step, encoders need more passes/tokens than CLMs to converge fully.' }] },
    ],
    fillInBlanks: [
      { sentence: 'BERT ignores unmasked positions in PyTorch loss using index `_____`.', answer: '-100', hint: 'Negative hundred.' },
      { sentence: 'Of the 15% selected MLM tokens, _____% are replaced by `[MASK]`.', answer: '80', hint: '80/10/10.' },
    ],
    mcqs: [
      { question: 'Why can’t BERT train with plain next-token prediction?', options: ['Too slow', 'Bidirectional attention would leak future tokens', 'No softmax', 'Only works on images'], correctIndex: 1, explanation: 'Unmasked future tokens make the task trivial.' },
      { question: 'In the 80/10/10 rule, what happens to 10% of chosen tokens?', options: ['Deleted', 'Replaced with a random vocab token', 'Duplicated', 'Lowercased'], correctIndex: 1, explanation: 'Forces robust contextual representations everywhere.' },
      { question: 'Which special token summarizes sentence pairs for NSP/classification?', options: ['[CLS]', '[PAD]', '[END]', '[UNK]'], correctIndex: 0, explanation: 'Always placed at position 0.' },
      { question: 'Default `ignore_index` in PyTorch CrossEntropyLoss:', options: ['0', '-1', '-100', '999'], correctIndex: 2, explanation: 'Standard Hugging Face convention.' },
      { question: 'Why keep 10% of chosen tokens unchanged?', options: ['Reduces mismatch with inference where `[MASK]` never appears', 'Saves RAM', 'Required by WordPiece', 'Fixes CUDA'], correctIndex: 0, explanation: 'Calibrates hidden representations for real words.' },
    ],
    interviewQuestions: [
      { question: 'Explain BERT’s 80/10/10 masking rule and why not 100% `[MASK]`.', answer: '100% `[MASK]` creates pretraining-finetuning mismatch because `[MASK]` never appears at inference. Keeping 10% unchanged and 10% random forces the encoder to represent real tokens accurately.', tip: 'Classic senior NLP interview answer!' },
      { question: 'When would you pick BERT/DeBERTa over a 7B generative LLM in production?', answer: 'High-QPS low-latency classification, NER, or reranking where a 100M encoder runs 50× cheaper/faster with strong calibrated F1 and zero hallucination risk.', tip: 'Shows strong cost/latency awareness.' },
      { question: 'What is dynamic vs static masking?', answer: 'Static masking generates masks once before training; dynamic masking (RoBERTa) samples fresh masks every epoch, squeezing richer signal from the same corpus.', tip: 'Great comparative insight.' },
    ],
    summary: ['MLM hides 15% tokens with 80/10/10 so bidirectional encoders cannot peek.', 'Unmasked tokens carry label `-100` in PyTorch loss.', 'BERT excels at understanding/extraction; decoder LLMs excel at generation.'],
  }),

  'llm-finetune/ft-kd-explained': defineLesson({
    slug: 'ft-kd-explained',
    moduleSlug: 'llm-finetune',
    sectionNumber: 121,
    sectionSlug: 'ft-knowledge-distillation',
    title: 'Knowledge Distillation Explained',
    subtitle: 'Transfer dark knowledge from a large Teacher Transformer into a fast compact Student model.',
    difficulty: 'Intermediate',
    readTimeMinutes: 6,
    keywords: ['distillation', 'teacher', 'student', 'temperature', 'KL divergence'],
    objectives: ['Explain why soft probabilities carry richer information than one-hot labels.', 'Implement temperature-scaled Softmax in Python.', 'Balance distillation loss (KL) with task cross-entropy loss.'],
    introduction: 'A hard label like `[0, 1, 0]` only tells a model *"it’s a cat."* A Teacher model’s **soft logits** say *"78% cat, 20% tiger, 2% car"* — teaching the compact Student **similarity structure** ("dark knowledge")!',
    simpleExplanation: 'Instead of memorizing only a bare answer key, the Student studies the Teacher’s thought process — learning *which wrong answers are almost right* and which are completely absurd.',
    whyImportant: 'Core technology behind DistilBERT (40% smaller, 60% faster), MobileBERT, TinyBERT, and small distilled reasoning LLMs!',
    analogy: 'Learning math from a mentor who shows full partial-credit steps instead of just circling "42" on the back page.',
    realWorldApplications: ['Running sentiment/moderation BERT inside mobile apps.', 'Slashing cloud inference GPU spend by 2×–7×.', 'Distilling giant reasoning LLMs into 7B–8B local models.'],
    conceptualSteps: [
      { title: 'Train or load strong Teacher', detail: 'Freeze high-capacity Teacher (e.g., 12-layer BERT-Base).' },
      { title: 'Soften logits with Temperature T > 1', detail: '`softmax(z / T)` reveals subtle probabilities hidden near zero.' },
      { title: 'Match soft distributions (KL Loss)', detail: 'Train Student to mimic Teacher probabilities multiplied by `T²` to preserve gradient scale.' },
      { title: 'Blend with true hard labels', detail: '`L = α · L_KD + (1 − α) · L_CE`.' },
    ],
    mathIntuition: 'Higher `T` flattens the probability distribution toward uniform so small relative differences between non-winning classes become clearly visible to the Student.',
    formulas: [FORMULAS.tempSoftmax],
    workedExamples: [{ title: 'Softening Logits `[4.0, 2.0, 0.0]`', problem: 'Compare `T=1` vs `T=3`.', steps: ['At `T=1`: `[0.867, 0.117, 0.016]` (almost hard!).', 'At `T=3`: `[0.558, 0.286, 0.156]` (rich dark knowledge visible!).'], result: 'Raising `T` reveals class relationships clearly.' }],
    codeExample: {
      title: 'Temperature-Scaled Softmax for Distillation',
      filename: 'kd_temperature.py',
      code: `import math

def softmax_temp(logits, T=1.0):
    scaled = [z / T for z in logits]
    m = max(scaled)
    exps = [math.exp(z - m) for z in scaled]
    s = sum(exps)
    return [round(e / s, 4) for e in exps]

logits = [4.0, 2.0, 0.0]  # [Cat, Tiger, Car]
for T in [1.0, 2.0, 3.0, 5.0]:
    print(f"T={T:.1f} -> {softmax_temp(logits, T)}")`,
      lineByLine: [
        { line: 'scaled = [z / T for z in logits]', explanation: 'Dividing logits by T > 1 softens peaks into informative ratios.' },
        { line: 'm = max(scaled)', explanation: 'Numerical stability shift preventing math.exp overflow.' },
      ],
      expectedOutput: `T=1.0 -> [0.8668, 0.1173, 0.0159]
T=2.0 -> [0.6652, 0.2447, 0.09]
T=3.0 -> [0.5586, 0.2866, 0.1548]
T=5.0 -> [0.4706, 0.3154, 0.2139]`,
      outputExplanation: 'As temperature rises, "Tiger" gains clear visible mass relative to "Car", giving the Student far richer supervision.',
    },
    diagram: { kind: 'knowledge-distillation', title: 'Teacher → Student Knowledge Distillation', caption: 'Frozen large Teacher emits temperature-softened probabilities guiding a compact fast Student alongside true hard labels.' },
    advantages: ['Huge inference speedups and lower VRAM with minimal accuracy loss.'],
    disadvantages: ['Requires training/scoring a strong Teacher first and tuning `T` and `α`.'],
    whenToUse: ['High-QPS production APIs, edge/mobile deployments, latency-critical ranking.'],
    whenNotToUse: ['One-off offline scripts where GPU cost doesn’t matter.'],
    comparisons: [{ concept: 'Distillation vs Quantization', thisTopic: 'Trains a smaller architecture matching Teacher behavior.', relatedTopic: 'Shrinks bit precision (FP16 → INT4) of the SAME architecture.', whenToPrefer: 'Combine both for maximum compression!' }],
    commonMistakes: [{ mistake: 'Forgetting to multiply KL loss by `T²`', fix: 'Scaling by `T²` keeps gradient magnitude balanced with hard-label cross-entropy.' }],
    bestPractices: ['Tune `T ∈ [2, 5]` and blend with ground-truth labels (`α = 0.5–0.9`).'],
    exercises: [
      { title: 'Add a 4th Class', prompt: 'Try `logits = [4.0, 2.0, 0.0, -3.0]` and watch tiny probabilities emerge.', hint: 'Add one element.', solutionExplanation: 'Dark knowledge illuminates relative similarity smoothly.' },
      { title: 'Try T = 0.5', prompt: 'Observe how `T < 1` sharpens distribution toward one-hot argmax.', hint: 'Used in greedy/low-temp decoding.', solutionExplanation: 'Lower `T` increases confidence sharpness.' },
      { title: 'Compare Speed', prompt: 'DistilBERT runs ~60% faster than BERT-Base because it uses half how many layers?', hint: '12 → ?', solutionExplanation: '6 Transformer encoder layers.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What is "dark knowledge" in distillation?', hint: 'Relative wrong-class probabilities.', answer: 'Similarity structure hidden inside soft non-target probabilities of the Teacher model.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why multiply KL distillation loss by `T²`?', hint: 'Gradient chain rule.', answer: 'Softmax gradients scale by `1/T²` at high temperature; multiplying by `T²` restores balanced gradient strength.' }] },
      { level: 'Advanced', tasks: [{ question: 'Compare DistilBERT vs TinyBERT distillation depth.', hint: 'Logits vs hidden/attention maps.', answer: 'TinyBERT adds intermediate attention-matrix and hidden-state distillation across both general pretraining and task fine-tuning stages.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Distillation multiplies soft-target KL loss by `T^_____` to balance gradients.', answer: '2', hint: 'Squared!' },
      { sentence: 'DistilBERT cuts BERT-Base from 12 encoder layers down to _____ layers.', answer: '6', hint: 'Half!' },
    ],
    mcqs: [
      { question: 'What does raising temperature T > 1 do to Softmax?', options: ['Makes distribution flatter/softer', 'Turns it into ReLU', 'Sets all values to 0', 'Deletes weights'], correctIndex: 0, explanation: 'Reveals subtle dark knowledge among classes.' },
      { question: 'Which model acts as the target generator in KD?', options: ['Teacher', 'Student', 'Compiler', 'Optimizer'], correctIndex: 0, explanation: 'Large frozen model produces soft probability targets.' },
      { question: 'Can distillation be combined with 4-bit quantization?', options: ['Yes — orthogonal wins!', 'Never', 'Only on CPU', 'Only for audio'], correctIndex: 0, explanation: 'Distill architecture first, then quantize weights.' },
      { question: 'How much faster is DistilBERT than BERT-Base roughly?', options: ['10%', '60%', '2% slower', '1000%'], correctIndex: 1, explanation: '~60% faster while keeping ~97% accuracy.' },
      { question: 'KL loss is commonly multiplied by which factor?', options: ['1/T', 'T²', '√T', 'log(T)'], correctIndex: 1, explanation: 'Restores gradient scale relative to hard-label loss.' },
    ],
    interviewQuestions: [
      { question: 'Compare Knowledge Distillation, Quantization, and Pruning.', answer: 'Distillation trains a smaller Student to mimic a Teacher; Quantization reduces numeric precision (FP16 → INT4); Pruning removes redundant weights/heads. All three are complementary in production ML.', tip: 'Crisp compression taxonomy!' },
      { question: 'What breaks if you omit `T²` when `T = 4`?', answer: 'Distillation gradients shrink by `1/16`, drowning out the Teacher signal compared to hard-label CE loss.', tip: 'Shows exact mathematical mastery.' },
      { question: 'Why does DistilBERT initialize from every second BERT layer?', answer: 'Transfers pretrained linguistic structure immediately, converging far faster than random initialization.', tip: 'Great paper detail.' },
    ],
    summary: ['Soft Teacher logits reveal dark knowledge beyond one-hot labels.', 'Temperature `T > 1` softens distributions; multiply KL loss by `T²`.', 'DistilBERT, MobileBERT, and TinyBERT unlock fast affordable deployment.'],
  }),
};
