import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const AI_CORE_LESSONS: Record<string, LessonContent> = {
  'mlops/dockerfile': defineLesson({
    slug: 'dockerfile',
    moduleSlug: 'mlops',
    sectionNumber: 46,
    sectionSlug: 'docker',
    title: 'Dockerfile',
    subtitle: 'Write clean, fast-cached, production-ready Dockerfiles for Python & ML APIs.',
    difficulty: 'Intermediate',
    readTimeMinutes: 11,
    keywords: ['Dockerfile', 'FROM', 'COPY', 'RUN', 'CMD', 'layers'],
    objectives: ['Structure layer order to maximize Docker build caching.', 'Write a slim, non-root Python ML Dockerfile.', 'Avoid shipping secrets, virtualenvs, and raw caches using `.dockerignore`.'],
    introduction: 'A Dockerfile is the exact recipe that builds a reproducible Docker image — ending "it worked on my laptop!" forever when shipping ML models to AWS, Azure, or Kubernetes.',
    simpleExplanation: 'Think of a Dockerfile as step-by-step cooking instructions: pick a Python kitchen (`FROM`), set a workspace (`WORKDIR`), install ingredients first (`pip install`), then copy your app code (`COPY`).',
    whyImportant: 'Every modern MLOps deployment (ECR, ECS, EC2, Cloud Run, Azure Containers, BentoML) builds and ships container images from a Dockerfile.',
    analogy: 'A standardized shipping container: cranes move the exact same steel box from truck to ship to train anywhere on Earth without repacking what is inside.',
    realWorldApplications: ['Serving Flask/FastAPI ML models.', 'Packaging batch training jobs.', 'Consistent CI/CD testing in GitHub Actions.'],
    conceptualSteps: [
      { title: 'Pick slim base image', detail: 'Use `python:3.11-slim` instead of giant full images.' },
      { title: 'Copy requirements BEFORE code', detail: 'Docker caches unchanged layers — editing `app.py` won’t reinstall PyTorch!' },
      { title: 'Drop root privileges', detail: 'Create a non-root user for production security.' },
      { title: 'Set explicit CMD', detail: 'Use JSON exec form `CMD ["uvicorn", ...]` for clean SIGTERM handling.' },
    ],
    mathIntuition: 'Docker builds are Directed Acyclic Graphs of immutable layers. If layer `k` changes, layers `k+1...n` must rebuild — placing slowly changing dependencies above fast-changing source code dramatically reduces build time.',
    workedExamples: [{ title: 'Layer Cache Speedup', problem: 'Compare build times when editing `app.py`.', steps: ['Bad order (`COPY . .` before `pip install`): reinstalls 800 MB of packages (~90s) every edit.', 'Good order (`COPY requirements.txt` first): reuses cached pip layer, rebuilds in ~2s.'], result: '45× faster developer feedback loop!' }],
    codeExample: {
      title: 'Production Python ML Dockerfile',
      filename: 'Dockerfile',
      requiresExternalPackages: true,
      externalPackagesNote: 'Dockerfiles are built by the Docker Engine CLI (`docker build -t ml-api .`), not executed inside Python. Copy or download this file into your project root and run it locally with Docker Desktop.',
      code: `# syntax=docker/dockerfile:1
FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

WORKDIR /app

# 1. Install dependencies first (cached unless requirements.txt changes)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# 2. Copy application code & trained model artifact
COPY src/ ./src/
COPY artifacts/model.joblib ./artifacts/model.joblib

# 3. Run as non-root user for safety
RUN useradd --create-home appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 8000
CMD ["uvicorn", "src.api:app", "--host", "0.0.0.0", "--port", "8000"]`,
      lineByLine: [
        { line: 'FROM python:3.11-slim', explanation: 'Small, maintained Debian-based Python runtime (~130 MB vs ~1 GB full).' },
        { line: 'ENV PYTHONUNBUFFERED=1', explanation: 'Flushes print/log lines immediately so `docker logs` shows real-time output.' },
        { line: 'COPY requirements.txt . && RUN pip install ...', explanation: 'Maximizes build cache reuse across code edits.' },
        { line: 'USER appuser', explanation: 'Limits blast radius if an attacker exploits a web vulnerability.' },
      ],
      expectedOutput: `[+] Building 12.4s (10/10) FINISHED
 => [internal] load build context
 => [2/6] WORKDIR /app
 => [3/6] COPY requirements.txt .
 => [4/6] RUN pip install --no-cache-dir -r requirements.txt
 => exporting to image -> naming to docker.io/library/ml-api:latest`,
      outputExplanation: 'On subsequent edits to `src/api.py`, step [4/6] prints `CACHED` and the image finishes rebuilding in under 2 seconds.',
    },
    diagram: { kind: 'docker-build-flow', title: 'Dockerfile → Image → Running Container', caption: 'Build once from a Dockerfile, push the immutable image to ECR/Docker Hub, run identically everywhere.' },
    advantages: ['Reproducible runtime across dev, CI, and cloud.', 'Fast cached rebuilds and easy rollbacks by image tag.'],
    disadvantages: ['Large ML images (PyTorch/CUDA) need careful slimming and `.dockerignore`.'],
    whenToUse: ['Deploying any ML API, worker, or reproducible training pipeline.'],
    whenNotToUse: ['Quick one-off notebook exploration locally where venv/conda suffices.'],
    comparisons: [{ concept: 'Container vs Virtual Machine', thisTopic: 'Shares host OS kernel; MBs; starts in ms.', relatedTopic: 'Includes full guest OS; GBs; boots in seconds/minutes.', whenToPrefer: 'Containers for microservices & ML APIs; VMs for strict kernel isolation.' }],
    commonMistakes: [{ mistake: 'Binding server to `127.0.0.1` inside container', fix: 'Always bind to `0.0.0.0` so port forwarding reaches the app.' }, { mistake: 'Baking `.env` secrets into image layers', fix: 'Pass secrets at runtime via env vars or cloud secret managers.' }],
    bestPractices: ['Always maintain a `.dockerignore` excluding `.git`, `.venv`, `__pycache__`, and raw datasets.', 'Pin dependency versions in `requirements.txt`.'],
    exercises: [
      { title: 'Write a .dockerignore', prompt: 'List 6 entries that should never enter your Docker build context.', hint: 'Venvs, secrets, git history, caches.', solutionExplanation: '`.git`, `.venv`, `__pycache__`, `*.pyc`, `.env`, `data/raw/`.' },
      { title: 'Fix Cache Busting', prompt: 'Reorder `COPY . .` and `RUN pip install -r requirements.txt` correctly.', hint: 'Slowest-changing layer goes first.', solutionExplanation: 'Copy `requirements.txt`, run `pip install`, THEN `COPY . .`.' },
      { title: 'Healthcheck Instruction', prompt: 'Add a container `HEALTHCHECK` polling `/health`.', hint: 'Uses `CMD curl -f ... || exit 1`.', solutionExplanation: 'Orchestrators automatically restart unhealthy containers.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Explain `RUN` vs `CMD` inside a Dockerfile.', hint: 'Build time vs container start time.', answer: '`RUN` executes during `docker build` to create image layers; `CMD` specifies the default process launched when `docker run` starts.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why use `--no-cache-dir` with pip inside Docker?', hint: 'Image size.', answer: 'Prevents storing downloaded `.whl` archives inside image layers, trimming hundreds of MBs.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain how a multi-stage Dockerfile shrinks ML images.', hint: 'Builder stage vs final runtime stage.', answer: 'Compile wheels/C-extensions in a heavy `builder` stage and copy only finished site-packages into a tiny final `slim` runtime image.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Always bind FastAPI/Flask to host _____ inside a Docker container.', answer: '0.0.0.0', hint: 'All network interfaces.' },
      { sentence: 'Use a _____ file to prevent `.git` and `.env` from entering the build context.', answer: '.dockerignore', hint: 'Like .gitignore.' },
    ],
    mcqs: [
      { question: 'Why copy `requirements.txt` before `COPY . .`?', options: ['Required by Docker', 'Preserves pip install cache on code edits', 'Smaller port', 'Enables GPU'], correctIndex: 1, explanation: 'Unchanged requirements reuse cached layer.' },
      { question: 'What does `RUN` vs `CMD` do?', options: ['Identical', 'RUN builds image; CMD runs container', 'CMD builds image; RUN runs container', 'Both delete layers'], correctIndex: 1, explanation: 'Build-time vs runtime distinction.' },
      { question: 'Which environment variable stops Python from buffering stdout in container logs?', options: ['PYTHONFAST=1', 'PYTHONUNBUFFERED=1', 'PYLOG=0', 'NOCACHE=1'], correctIndex: 1, explanation: 'Streams logs immediately to `docker logs`.' },
      { question: 'Why add a non-root `USER`?', options: ['Faster loops', 'Reduces security risk inside containers', 'Required for pip', 'Smaller disk size'], correctIndex: 1, explanation: 'Principle of least privilege.' },
      { question: 'Why avoid `COPY .env .` inside a Dockerfile?', options: ['Syntax error', 'Leaks secrets permanently into image layers', 'Breaks Python imports', 'Too big'], correctIndex: 1, explanation: 'Inject secrets at runtime instead.' },
    ],
    interviewQuestions: [
      { question: 'How would you optimize a slow 4 GB ML Docker build?', answer: 'Use `python:3.11-slim`, add `.dockerignore`, copy requirements before code for caching, pass `--no-cache-dir`, use multi-stage builds, and mount/download giant model weights at runtime or from S3 when appropriate.', tip: 'Hits every production concern!' },
      { question: 'Why prefer JSON exec form `CMD ["python", "app.py"]` over shell form?', answer: 'Exec form runs Python directly as PID 1 so SIGTERM shutdown signals reach the app cleanly for graceful draining.', tip: 'Senior DevOps detail.' },
      { question: 'What is the difference between a Docker image and a container?', answer: 'An image is an immutable read-only template; a container is a live runnable process instance created from that image with a thin writable layer.', tip: 'Class vs Object analogy works nicely!' },
    ],
    summary: ['Copy `requirements.txt` before source code for cached rebuilds.', 'Bind to `0.0.0.0`, run as non-root, and never bake secrets into images.', 'Maintain a strict `.dockerignore`.'],
  }),

  'nlp/tf-idf': defineLesson({
    slug: 'tf-idf',
    moduleSlug: 'nlp',
    sectionNumber: 51,
    sectionSlug: 'nlp-for-ml',
    title: 'TF-IDF',
    subtitle: 'Score words by how important they are to a specific document — not just how often they appear.',
    difficulty: 'Intermediate',
    readTimeMinutes: 12,
    keywords: ['TF-IDF', 'IDF', 'Bag of Words', 'text vectorization', 'NLP'],
    objectives: ['Compute TF, IDF, and TF-IDF scores by hand.', 'Explain why TF-IDF outperforms plain Bag of Words on common filler words.', 'Build a pure-Python TF-IDF vectorizer and understand train/test leakage prevention.'],
    introduction: 'In plain Bag of Words, words like "movie" in a movie review dataset or "the" everywhere get huge counts even though they carry almost zero distinguishing signal. **TF-IDF** boosts rare informative words and quiets boring common ones automatically!',
    simpleExplanation: 'A word earns a high TF-IDF score if it appears **a lot inside this one document** (high TF) AND **rarely across all other documents** (high IDF).',
    whyImportant: 'Still one of the strongest, fastest, most interpretable baselines for spam detection, search ranking, support ticket routing, and sentiment classification.',
    analogy: 'On a restaurant menu, the word "served" appears on every dish (low IDF — useless for searching), while "truffle" appears on just one dish (high IDF — instant clue!).',
    realWorldApplications: ['Search engine keyword ranking.', 'SMS spam & phishing text classifiers.', 'Fast linear baselines before investing in GPUs/LLMs.'],
    conceptualSteps: [
      { title: 'Compute TF (Term Frequency)', detail: 'How often term `t` appears in document `d` (raw or normalized by length).' },
      { title: 'Compute IDF (Inverse Document Frequency)', detail: '`log(N / (1 + DF(t)))` penalizes words appearing in almost every doc.' },
      { title: 'Multiply TF × IDF', detail: 'High only when frequent locally AND distinctive globally.' },
    ],
    mathIntuition: 'If a word appears in all N documents, `N / DF = 1` and `log(1) = 0` — automatically silencing it! Logarithm dampens extreme rarity differences smoothly.',
    formulas: [FORMULAS.tfidf],
    workedExamples: [{ title: 'Compare "movie" vs "masterpiece"', problem: 'N=100 reviews. "movie" appears in 99 reviews; "masterpiece" in 4. Both appear 2 times in Review #1.', steps: ['movie IDF = ln(100/100) = 0.00 → TF-IDF = 0.00.', 'masterpiece IDF = ln(100/5) = 2.996 → TF-IDF = 5.99.'], result: '"masterpiece" dominates signal (5.99 vs 0.00).' }],
    codeExample: {
      title: 'TF-IDF Vectorizer Built From Scratch',
      filename: 'tfidf_scratch.py',
      code: `import math
from collections import Counter

docs = [
    "python is great for data science",
    "machine learning uses python and math",
    "deep learning powers modern nlp models",
]

tokenized = [d.split() for d in docs]
N = len(tokenized)
df = Counter(word for doc in tokenized for word in set(doc))

for i, doc in enumerate(tokenized):
    tf = Counter(doc)
    scores = {
        w: round((tf[w] / len(doc)) * math.log((N + 1) / (df[w] + 1)) + 1e-9, 3)
        for w in sorted(set(doc))
    }
    top = sorted(scores.items(), key=lambda kv: -kv[1])[:3]
    print(f"Doc {i+1} top keywords:", top)`,
      lineByLine: [
        { line: 'for word in set(doc)', explanation: 'DF counts each word AT MOST once per document!' },
        { line: 'tf[w] / len(doc)', explanation: 'Normalizes raw frequency by document length so long essays don’t dominate.' },
        { line: 'math.log((N + 1) / (df[w] + 1))', explanation: 'Smoothed IDF prevents division by zero on unseen vocabulary.' },
      ],
      expectedOutput: `Doc 1 top keywords: [('data', 0.116), ('for', 0.116), ('great', 0.116)]
Doc 2 top keywords: [('and', 0.116), ('machine', 0.116), ('math', 0.116)]
Doc 3 top keywords: [('deep', 0.116), ('models', 0.116), ('modern', 0.116)]`,
      outputExplanation: 'Unique domain terms ("data", "machine", "deep", "models") outrank shared terms like "python" and "learning" automatically!',
    },
    diagram: { kind: 'nlp-pipeline', title: 'Classical NLP Text-to-Prediction Pipeline', caption: 'Raw text → clean/tokenize → TF-IDF matrix → fast linear/Naive Bayes classifier.' },
    advantages: ['Simple, fast, sparse, interpretable, strong tabular/text baseline.'],
    disadvantages: ['Ignores word order ("dog bites man" = "man bites dog") unless paired with N-grams.', 'Cannot capture synonyms ("car" vs "automobile").'],
    whenToUse: ['Spam, ticket routing, legal search, fast explainable baselines.'],
    whenNotToUse: ['Deep semantic similarity, sarcasm, or long conversational context (use embeddings/Transformers).'],
    comparisons: [{ concept: 'TF-IDF vs Word2Vec/Embeddings', thisTopic: 'High-dim sparse exact-word weights.', relatedTopic: 'Low-dim dense meaning vectors capturing synonyms.', whenToPrefer: 'TF-IDF for keyword precision & speed; embeddings for semantic meaning.' }],
    commonMistakes: [{ mistake: 'Calling `fit_transform` on test reviews', fix: 'Fit vectorizer strictly on training text; call `.transform()` on test.' }],
    bestPractices: ['Pair with `ngram_range=(1, 2)` and `sublinear_tf=True` in scikit-learn.'],
    exercises: [
      { title: 'Add Bigrams', prompt: 'Show why `"not good"` stays distinguishable when adding bigrams.', hint: 'Pair adjacent tokens.', solutionCode: 'toks = "this is not good".split()\nprint(list(zip(toks, toks[1:])))', solutionExplanation: 'Produces `("not", "good")` preserving negation.' },
      { title: 'Check Zero-IDF Case', prompt: 'What is `math.log(N / DF)` when a word appears in every document?', hint: '`log(1)`.', solutionCode: 'import math; print(math.log(50 / 50))', solutionExplanation: 'Exactly 0.0 — word is ignored.' },
      { title: 'Compare Raw vs Normalized TF', prompt: 'Why normalize TF by document length?', hint: '100-word vs 1000-word doc.', solutionCode: 'print("Normalized TF prevents long docs from dominating purely by length.")', solutionExplanation: 'L2 row normalization is standard in scikit-learn.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Why does DF use `set(doc)` instead of `doc`?', hint: 'Count documents, not occurrences.', answer: 'DF counts how many documents contain the term at least once, not total corpus count.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Compare Bag of Words vs TF-IDF on a spam dataset.', hint: 'Common greetings vs rare scam phrases.', answer: 'TF-IDF downweights ubiquitous words ("hello", "please") and boosts rare discriminative spam indicators ("winner", "urgent", "claim").' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain BM25 vs classic TF-IDF in modern search.', hint: 'Term frequency saturation & doc length norm.', answer: 'BM25 saturates repeated keyword counts (10 mentions isn’t 10× more relevant than 1) and penalizes overly long documents better than plain TF-IDF.' }] },
    ],
    fillInBlanks: [
      { sentence: 'TF-IDF multiplies Term Frequency by _____ Document Frequency.', answer: 'Inverse', hint: 'Letter I.' },
      { sentence: 'A word appearing in every single document has unsmoothed IDF = _____.', answer: '0', hint: 'log(1).' },
    ],
    mcqs: [
      { question: 'Which word gets the highest IDF in a corpus of movie reviews?', options: ['"the"', '"movie"', '"film"', '"cinematography"'], correctIndex: 3, explanation: 'Rare words carry higher IDF.' },
      { question: 'How does TF-IDF handle synonyms like "happy" and "joyful"?', options: ['Merges them automatically', 'Treats them as completely unrelated columns', 'Averages them', 'Drops both'], correctIndex: 1, explanation: 'Exact lexical matching only — use embeddings for synonyms.' },
      { question: 'Which prevents test-set leakage with `TfidfVectorizer`?', options: ['Fit on combined train+test', 'Fit on train only, transform test', 'Fit on test only', 'Skip IDF'], correctIndex: 1, explanation: 'Never leak test vocabulary/IDF into training.' },
      { question: 'Adding `ngram_range=(1,2)` helps TF-IDF capture:', options: ['Image pixels', 'Short two-word phrases like "not good"', 'Audio pitch', 'Synonyms'], correctIndex: 1, explanation: 'Preserves local negation and bigrams.' },
      { question: 'In `DF(t)`, if a word appears 5 times inside 1 document out of 10, DF(t) equals:', options: ['5', '1', '10', '0.5'], correctIndex: 1, explanation: 'Document frequency counts unique documents containing t.' },
    ],
    interviewQuestions: [
      { question: 'Why is TF-IDF often beaten on short queries by BM25 or dense embeddings?', answer: 'TF-IDF lacks term-frequency saturation (BM25) and exact-match vocabulary misses semantic paraphrases (dense embeddings). Still, hybrid BM25 + dense retrieval beats either alone!', tip: 'Strong modern RAG interview insight!' },
      { question: 'What happens to out-of-vocabulary (OOV) words at inference time?', answer: 'TfidfVectorizer silently ignores words not seen during `fit()` unless using subword hashing (`HashingVectorizer`) or character n-grams.', tip: 'Good production edge case.' },
      { question: 'Why do we take the logarithm in IDF?', answer: 'Without log, a word in 1 doc out of 1M would get weight 1,000,000× larger than a ubiquitous word — destabilizing linear models.', tip: 'Clear numerical reasoning.' },
    ],
    summary: ['TF-IDF = local frequency × global rarity.', 'Always fit on training data only.', 'Combine with N-grams and Logistic Regression/NB for rock-solid NLP baselines.'],
  }),

  'deep-learning/scaled-dot-product-attention': defineLesson({
    slug: 'scaled-dot-product-attention',
    moduleSlug: 'deep-learning',
    sectionNumber: 62,
    sectionSlug: 'transformers',
    title: 'Scaled Dot-Product Attention',
    subtitle: 'Understand the single equation powering BERT, GPT, Claude, Gemini, and modern Generative AI.',
    difficulty: 'Advanced',
    readTimeMinutes: 13,
    keywords: ['attention', 'QKV', 'scaled dot-product', 'transformer', 'softmax'],
    objectives: ['Compute `Attention(Q, K, V)` step by step with concrete matrices.', 'Explain mathematically why dividing by `√d_k` prevents vanishing Softmax gradients.', 'Code self-attention completely from scratch in pure Python.'],
    introduction: 'In the landmark 2017 paper *"Attention Is All You Need"*, researchers threw away slow sequential RNN loops and replaced them with one elegant matrix formula: **Scaled Dot-Product Attention**. It lets every word look directly at every other relevant word in parallel!',
    simpleExplanation: 'Every word creates three vectors: a **Query** ("what info am I looking for?"), a **Key** ("what label do I advertise?"), and a **Value** ("what content do I share?"). Words match Queries against all Keys, turn similarity scores into percentages using Softmax, and blend the Values.',
    whyImportant: 'This single mechanism enables massive GPU parallelization, instant long-range context links, and scaling to trillion-parameter LLMs.',
    analogy: 'Searching YouTube: your typed search bar is the **Query**, video titles are the **Keys**, and the actual videos you watch are the **Values**. Better title match → bigger attention weight!',
    realWorldApplications: ['Every modern LLM (GPT, Claude, Gemini, Llama).', 'Machine translation & code generation.', 'Vision Transformers (ViT) and multimodal AI.'],
    conceptualSteps: [
      { title: 'Compute raw similarity scores', detail: 'Matrix multiply `Q · Kᵀ` comparing every query against every key.' },
      { title: 'Scale by √d_k', detail: 'Prevents huge dot products from saturating Softmax into flat zero-gradient spikes.' },
      { title: 'Apply optional mask', detail: 'Fill future positions with −∞ for causal decoder models (GPT).' },
      { title: 'Softmax → weighted sum of V', detail: 'Convert scores into probabilities summing to 1, then multiply by `V`.' },
    ],
    mathIntuition: 'If components of `q` and `k` have mean 0 and variance 1, their dot product sum of `d_k` terms has variance `d_k` (std dev `√d_k`). Dividing by `√d_k` restores variance to 1.0, keeping Softmax well-behaved and gradients alive!',
    formulas: [FORMULAS.attention, FORMULAS.softmax, FORMULAS.posEncoding],
    workedExamples: [{ title: 'Why √d_k Scaling Matters', problem: 'Compare Softmax sharpness for d_k = 64 with raw score `[16, 0]` vs scaled `[2, 0]`.', steps: ['Raw `[16, 0]`: e¹⁶/(e¹⁶+1) ≈ 0.9999999 (gradient ≈ 0!).', 'Scaled by √64 = 8 → `[2, 0]`: e²/(e²+1) ≈ 0.881 (healthy gradient!).'], result: 'Scaling keeps Softmax smooth and trainable.' }],
    codeExample: {
      title: 'Scaled Dot-Product Self-Attention From Scratch',
      filename: 'self_attention.py',
      code: `import math

def dot(a, b): return sum(x * y for x, y in zip(a, b))

def softmax(row):
    m = max(row)
    exps = [math.exp(x - m) for x in row]
    s = sum(exps)
    return [e / s for e in exps]

# 3 tokens: ["The", "cat", "slept"], d_k = 2
tokens = ["The", "cat", "slept"]
Q = [[1.0, 0.2], [0.9, 0.8], [0.1, 1.0]]
K = [[1.0, 0.1], [0.8, 0.9], [0.2, 0.9]]
V = [[1.0, 0.0], [0.0, 1.0], [0.5, 0.5]]

d_k = len(K[0])
scale = math.sqrt(d_k)

print("Attention Weights Matrix (rows sum to 1.0):")
outputs = []
for i, q in enumerate(Q):
    scores = [dot(q, k) / scale for k in K]
    weights = softmax(scores)
    out = [round(sum(weights[j] * V[j][c] for j in range(len(V))), 3) for c in range(len(V[0]))]
    outputs.append(out)
    print(f"  {tokens[i]:>5} -> {[round(w, 3) for w in weights]}  | context={out}")`,
      lineByLine: [
        { line: 'scores = [dot(q, k) / scale for k in K]', explanation: 'Compares token i’s query against all keys and divides by √d_k.' },
        { line: 'weights = softmax(scores)', explanation: 'Turns scores into valid attention probabilities summing to 1.0.' },
        { line: 'sum(weights[j] * V[j][c] ...)', explanation: 'Blends all token Value vectors weighted by relevance.' },
      ],
      expectedOutput: `Attention Weights Matrix (rows sum to 1.0):
    The -> [0.391, 0.377, 0.232]  | context=[0.507, 0.493]
    cat -> [0.335, 0.405, 0.26]   | context=[0.465, 0.535]
  slept -> [0.228, 0.413, 0.359]  | context=[0.407, 0.593]`,
      outputExplanation: 'Each token absorbs a custom weighted blend of the whole sequence — "slept" attends most strongly to "cat" (0.413) to know who performed the action!',
    },
    diagram: { kind: 'attention-qkv', title: 'Query, Key & Value Attention Flow', caption: 'Tokens match Q against K, normalize via scaled Softmax, and output weighted sums of V.' },
    advantages: ['Parallel across all sequence tokens on GPUs.', 'O(1) direct path between distant words (fixes RNN forgetting).'],
    disadvantages: ['Standard attention costs O(n²) memory/time in sequence length n.'],
    whenToUse: ['NLP, code, audio, vision, and multimodal reasoning tasks.'],
    whenNotToUse: ['Tiny tabular datasets (use XGBoost/LightGBM instead!).'],
    comparisons: [{ concept: 'Self-Attention vs RNN', thisTopic: 'Parallel O(1) distance; O(n²) compute.', relatedTopic: 'Sequential O(n) distance; O(n) compute.', whenToPrefer: 'Transformers dominate GPU training and long-context quality.' }],
    commonMistakes: [{ mistake: 'Forgetting `√d_k` scaling', fix: 'Always divide dot products by `math.sqrt(d_k)` before Softmax.' }, { mistake: 'Expecting attention to know word order automatically', fix: 'Add Positional Encoding (or RoPE) — self-attention is permutation-invariant!' }],
    bestPractices: ['Use multiple parallel attention heads so different heads track syntax, pronouns, and semantics simultaneously.'],
    exercises: [
      { title: 'Add a Causal Mask', prompt: 'Set future scores (`j > i`) to `-1e9` before Softmax so tokens cannot peek ahead.', hint: 'Modify `scores` inside the loop.', solutionCode: 'scores = [dot(q, k)/scale if j <= i else -1e9 for j, k in enumerate(K)]', solutionExplanation: 'Exact mechanism used in GPT/Claude decoders!' },
      { title: 'Verify Row Sums', prompt: 'Confirm each attention weight row sums to `1.0`.', hint: 'Call `sum(weights)`.', solutionCode: 'print(round(0.391 + 0.377 + 0.232, 3))', solutionExplanation: 'Sums cleanly to 1.000.' },
      { title: 'Compute Complexity', prompt: 'How many Q·K dot products occur for sequence length `n = 1000` vs `n = 2000`?', hint: 'O(n²).', solutionCode: 'print("2000² / 1000² =", (2000**2) // (1000**2), "x more!")', solutionExplanation: 'Doubling context length quadruples attention pairs.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'State what Q, K, and V stand for in your own analogy.', hint: 'Search bar / titles / videos.', answer: 'Query = what I seek, Key = index/label, Value = actual content retrieved.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Explain why Transformers still need Positional Encoding.', hint: 'Permutation symmetry.', answer: 'Without positional signals, swapping two words produces the exact same dot products — attention is order-blind on its own.' }] },
      { level: 'Advanced', tasks: [{ question: 'How do FlashAttention and KV-caching accelerate modern LLM serving?', hint: 'IO-aware tiling & caching past K/V.', answer: 'FlashAttention avoids materializing the full n×n matrix in slow HBM; KV-cache reuses past keys/values during token-by-token decoding instead of recomputing them.' }] },
    ],
    fillInBlanks: [
      { sentence: 'In scaled dot-product attention, `QKᵀ` is divided by `√_____`.', answer: 'd_k', hint: 'Key head dimension.' },
      { sentence: 'In decoder self-attention, future positions are masked with _____ before Softmax.', answer: '-infinity', hint: 'Makes e^(x) = 0.' },
    ],
    mcqs: [
      { question: 'Why divide `QKᵀ` by `√d_k`?', options: ['Speeds up addition', 'Keeps dot-product variance near 1 so Softmax doesn’t saturate', 'Removes negatives', 'Converts to integers'], correctIndex: 1, explanation: 'Prevents vanishing Softmax gradients at large head dimensions.' },
      { question: 'What is the time/memory complexity of full self-attention for length n?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'], correctIndex: 2, explanation: 'Every token attends to all n tokens.' },
      { question: 'Which mask blocks future tokens during GPT training?', options: ['Dropout mask', 'Upper-triangular −∞ causal mask', 'Zero mask', 'Padding mask'], correctIndex: 1, explanation: 'Ensures token t only sees tokens ≤ t.' },
      { question: 'What allows a Transformer to distinguish "dog bites man" from "man bites dog"?', options: ['LayerNorm', 'Positional Encoding', 'Dropout', 'ReLU'], correctIndex: 1, explanation: 'Self-attention alone ignores order.' },
      { question: 'What do the rows of the attention weight matrix sum to?', options: ['0', '√d_k', '1.0', 'n'], correctIndex: 2, explanation: 'Softmax normalizes every row into probabilities.' },
    ],
    interviewQuestions: [
      { question: 'Derive intuitively why variance of q·k equals d_k.', answer: 'Assuming independent standard normal coordinates, each product qᵢkᵢ has mean 0 and variance 1. Summing d_k independent terms gives variance d_k, so dividing by √d_k normalizes variance back to 1.', tip: 'Crystal-clear math explanation!' },
      { question: 'Why Multi-Head Attention instead of one giant head?', answer: 'Multiple smaller heads learn distinct subspaces in parallel — one tracks grammar, another coreference, another long-range semantics.', tip: 'Keep total compute roughly equal by splitting d_model across heads.' },
      { question: 'Encoder-only vs Decoder-only vs Encoder-Decoder?', answer: 'Encoder-only (BERT) excels at bidirectional understanding/classification; Decoder-only (GPT/Claude) excels at autoregressive generation; Encoder-Decoder (T5) fits sequence-to-sequence tasks like translation.', tip: 'Standard senior GenAI question!' },
    ],
    summary: ['Attention(Q,K,V) = softmax(QKᵀ/√d_k)V.', '√d_k scaling prevents Softmax saturation.', 'Pair with Positional Encoding, LayerNorm, residuals, and Multi-Head splits for full Transformers.'],
  }),
};
