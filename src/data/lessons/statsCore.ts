import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const STATS_CORE_LESSONS: Record<string, LessonContent> = {
  'statistics/mean-median-mode': defineLesson({
    slug: 'mean-median-mode',
    moduleSlug: 'statistics',
    sectionNumber: 20,
    sectionSlug: 'intro-statistics',
    title: 'Mean, Median and Mode',
    subtitle: 'Master the three measures of central tendency and know exactly which one survives outliers.',
    difficulty: 'Beginner',
    readTimeMinutes: 12,
    keywords: ['mean', 'median', 'mode', 'central tendency', 'outliers'],
    objectives: [
      'Compute mean, median, and mode accurately by hand and in Python.',
      'Explain why extreme outliers distort the mean but barely move the median.',
      'Select the right measure for skewed salaries, exam scores, and categorical labels.',
    ],
    introduction: 'When handed 10,000 customer orders or student exam scores, your brain cannot read every number. Central tendency compresses an entire dataset into one single "typical" value — and picking the wrong one can mislead an entire business!',
    simpleExplanation: 'Mean is the equal-sharing average. Median is the exact middle value after sorting from smallest to largest. Mode is the value that shows up most often.',
    whyImportant: 'Used daily in exploratory data analysis, missing-value imputation (mean for symmetric, median for skewed, mode for categorical), and KPI reporting.',
    analogy: 'Imagine 4 friends earning $50k sitting in a café. A billionaire walks in. The **mean** income shoots past $200M — making everyone look rich! The **median** barely moves and still shows the real typical person.',
    realWorldApplications: ['Filling missing house prices (median) vs missing category labels (mode).', 'Reporting website latency (median p50 vs mean).', 'Evaluating average daily sales when holidays spike demand.'],
    conceptualSteps: [
      { title: 'Mean (x̄)', detail: 'Add every value and divide by how many values exist.' },
      { title: 'Median', detail: 'Sort the data. Pick the middle value (odd n) or average the two middle values (even n).' },
      { title: 'Mode', detail: 'Count frequencies and pick the most frequent value (works on text categories too!).' },
    ],
    mathIntuition: 'Mathematically, the mean minimizes squared error Σ(xᵢ − c)², while the median minimizes absolute error Σ|xᵢ − c|. That quadratic penalty is why a single huge outlier drags the mean so dramatically.',
    formulas: [FORMULAS.mean],
    workedExamples: [
      { title: 'Income Outlier Showdown', problem: 'Compare mean, median, and mode of `[40, 45, 50, 50, 1000]` (in $k).', steps: ['Mean = (40+45+50+50+1000)/5 = 1185/5 = 237.', 'Sorted middle (3rd value) = 50.', 'Most frequent value = 50 (appears twice).'], result: 'Mean = $237k (misleading!), Median = $50k, Mode = $50k' },
    ],
    codeExample: {
      title: 'Mean, Median & Mode in Pure Python',
      filename: 'central_tendency.py',
      code: `import statistics as stats

salaries_k = [40, 45, 50, 50, 60, 1000]  # 1000 is an outlier

mean_val = stats.mean(salaries_k)
median_val = stats.median(salaries_k)
mode_val = stats.mode(salaries_k)

print(f"Salaries ($k): {salaries_k}")
print(f"Mean   : \${mean_val:.2f}k  <-- pulled up by outlier")
print(f"Median : \${median_val:.2f}k  <-- robust middle")
print(f"Mode   : \${mode_val:.2f}k  <-- most common")

# Mode also works for categorical data!
plans = ["Free", "Pro", "Free", "Team", "Free", "Pro"]
print("Most popular plan:", stats.mode(plans))`,
      lineByLine: [
        { line: 'import statistics as stats', explanation: 'Uses Python’s built-in statistics module (runs cleanly in browser!).' },
        { line: 'stats.mean(salaries_k)', explanation: 'Sums all 6 salaries and divides by 6.' },
        { line: 'stats.median(salaries_k)', explanation: 'Averages the two middle numbers (50 and 50) for even length.' },
        { line: 'stats.mode(plans)', explanation: 'Finds the most frequent category — impossible with mean/median.' },
      ],
      expectedOutput: `Salaries ($k): [40, 45, 50, 50, 60, 1000]
Mean   : $207.50k  <-- pulled up by outlier
Median : $50.00k  <-- robust middle
Mode   : $50.00k  <-- most common
Most popular plan: Free`,
      outputExplanation: 'Notice how the single $1000k outlier pushed the mean over 4× higher than the typical salary, while the median stayed rock steady at $50k.',
    },
    diagram: { kind: 'central-tendency', title: 'Mean vs Median vs Mode Across Shapes', caption: 'Toggle Symmetric, Right-Skewed, and Left-Skewed to watch extreme tails pull the Mean past the Median while Mode stays at the peak.' },
    advantages: ['Simple to calculate and explain to non-technical audiences.', 'Median resists outliers; mode supports categorical data.'],
    disadvantages: ['Alone, they hide spread (two datasets with mean 50 can look wildly different!).'],
    whenToUse: ['Mean for symmetric numeric data; Median for skewed data/salaries/latency; Mode for categories.'],
    whenNotToUse: ['Never report mean alone on heavily skewed or bimodal distributions.'],
    comparisons: [
      { concept: 'Mean vs Median', thisTopic: 'Uses every value’s magnitude (sensitive to outliers).', relatedTopic: 'Depends only on rank order (robust).', whenToPrefer: 'Prefer median for skewed distributions.' },
    ],
    commonMistakes: [{ mistake: 'Computing median without sorting first', fix: 'Always sort the data before picking the middle position.' }, { mistake: 'Filling missing city names with mean', fix: 'Use mode for categorical columns.' }],
    bestPractices: ['Always pair central tendency with a spread metric (std dev or IQR).', 'Check histogram skewness before choosing mean vs median imputation.'],
    exercises: [
      { title: 'Even-Length Median', prompt: 'Find the median of `[12, 4, 8, 20]`.', hint: 'Sort first → `[4, 8, 12, 20]`.', solutionCode: 'import statistics; print(statistics.median([12, 4, 8, 20]))', solutionExplanation: 'Average of middle two (8 and 12) is 10.0.' },
      { title: 'Detect Skew Direction', prompt: 'If mean = 85 and median = 62, which way is the distribution skewed?', hint: 'Mean gets dragged toward the tail.', solutionCode: 'print("Right-skewed (positive skew)")', solutionExplanation: 'Large high values pull the mean above the median.' },
      { title: 'Impute Missing Scores', prompt: 'Replace `None` in `[70, 75, None, 80, 95]` using the median of present values.', hint: 'Filter out `None` first.', solutionCode: 'import statistics\nvals = [70, 75, None, 80, 95]\nmed = statistics.median(v for v in vals if v is not None)\nprint([med if v is None else v for v in vals])', solutionExplanation: 'Imputes 77.5 cleanly without altering existing rows.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Compute mean, median, and mode of `[3, 7, 7, 9, 14]` by hand.', hint: 'Sum = 40.', answer: 'Mean = 8, Median = 7, Mode = 7.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Write a pure Python `my_mode(items)` function without importing `statistics`.', hint: 'Use a frequency dictionary.', answer: 'counts = {}\nfor x in items: counts[x] = counts.get(x, 0) + 1\nreturn max(counts, key=counts.get)' }] },
      { level: 'Advanced', tasks: [{ question: 'Show numerically why the mean minimizes Σ(x − c)² for `[1, 2, 9]`.', hint: 'Test c = 2 (median) vs c = 4 (mean).', answer: 'At c=2: 1+0+49 = 50. At c=4: 9+4+25 = 38 (strictly smaller!).' }] },
    ],
    fillInBlanks: [
      { sentence: 'In a right-skewed dataset, the _____ is typically greater than the median.', answer: 'mean', hint: 'Pulled toward extreme highs.' },
      { sentence: 'The only central tendency measure that works on text categories is the _____.', answer: 'mode', hint: 'Most frequent item.' },
    ],
    mcqs: [
      { question: 'Which measure is LEAST affected by an extreme outlier?', options: ['Mean', 'Median', 'Range', 'Variance'], correctIndex: 1, explanation: 'Median depends only on middle rank, not outlier magnitude.' },
      { question: 'What is the median of `[10, 2, 8, 4]`?', options: ['6.0', '5.0', '8.0', '4.0'], correctIndex: 0, explanation: 'Sorted `[2, 4, 8, 10]` → (4+8)/2 = 6.0.' },
      { question: 'When Mean = Median = Mode, the distribution is typically:', options: ['Right-skewed', 'Left-skewed', 'Symmetric', 'Empty'], correctIndex: 2, explanation: 'Symmetric unimodal bell curves align all three at center.' },
      { question: 'Which imputation fills missing `country` values?', options: ['Mean', 'Median', 'Mode', 'Standard deviation'], correctIndex: 2, explanation: 'Categories cannot be averaged; use most frequent value.' },
      { question: 'What does the mean mathematically minimize?', options: ['Sum of absolute errors', 'Sum of squared errors', 'Max error', 'Entropy'], correctIndex: 1, explanation: 'The sample mean is the minimizer of SSE.' },
    ],
    interviewQuestions: [
      { question: 'Why do SRE teams report p50 (median) and p99 latency instead of mean latency?', answer: 'A handful of slow timeout requests wildly skew the mean, hiding what typical users actually experience. Percentiles reveal both median and worst-case tails clearly.', tip: 'Practical, real-world engineering answer.' },
      { question: 'If a dataset has mean > median, what shape do you expect?', answer: 'Positively skewed (long right tail), common in income, session duration, and house prices.', tip: 'Mention checking log transform if feeding linear models.' },
      { question: 'Can a dataset have more than one mode?', answer: 'Yes — bimodal (two peaks) or multimodal datasets signal distinct sub-populations (e.g., weekday vs weekend shoppers).', tip: 'Connect to feature engineering.' },
    ],
    summary: ['Mean = balance point; Median = robust middle; Mode = most frequent.', 'Use median whenever outliers or skew exist.', 'Always inspect spread alongside center.'],
  }),

  'statistics/sample-variance-n-minus-1': defineLesson({
    slug: 'sample-variance-n-minus-1',
    moduleSlug: 'statistics',
    sectionNumber: 20,
    sectionSlug: 'intro-statistics',
    title: 'Sample Variance and n−1',
    subtitle: 'Understand Bessel’s correction intuitively and prove it live with a Python simulation.',
    difficulty: 'Intermediate',
    readTimeMinutes: 11,
    keywords: ['sample variance', 'n-1', 'bessel correction', 'degrees of freedom', 'unbiased'],
    objectives: [
      'Compute population variance (÷ N) vs sample variance (÷ n−1).',
      'Explain intuitively why dividing by n systematically underestimates true variance.',
      'Verify Bessel’s correction using Monte Carlo simulation in Python.',
    ],
    introduction: 'One of the most famous statistics interview questions is: "Why is there an `n − 1` in the denominator of sample variance instead of `n`?" Today we replace mystery with crystal-clear intuition and live proof.',
    simpleExplanation: 'When you take a small sample, you don’t know the true population average `μ`, so you use the sample’s own average `x̄`. Because every point sits slightly closer to its own group’s center than to the true world center, dividing by `n` gives an answer that is slightly too small. Dividing by `n − 1` boosts it just enough to be fair on average!',
    whyImportant: 'Unbiased variance estimates power confidence intervals, t-tests, ANOVA, and correct NumPy vs Pandas defaults (`ddof=0` vs `ddof=1`).',
    analogy: 'Guessing a forest’s tree height variation from 3 trees in one sunny patch: those 3 trees look closer to *each other* than to the whole forest average. Dividing by 2 instead of 3 corrects that cozy optimism.',
    realWorldApplications: ['Correct A/B test standard error calculations.', 'Avoiding subtle bugs between `np.var` (`ddof=0`) and `pd.Series.var` (`ddof=1`).', 'Quality control with small factory sample batches.'],
    conceptualSteps: [
      { title: 'True center vs sample center', detail: 'The sample mean `x̄` minimizes Σ(xᵢ − c)² for that exact sample — so Σ(xᵢ − x̄)² ≤ Σ(xᵢ − μ)² always!' },
      { title: 'One degree of freedom is used up', detail: 'Once you know the sample mean and `n − 1` points, the last point is mathematically forced.' },
      { title: 'Correction factor', detail: 'Mathematically E[Σ(xᵢ − x̄)²] = (n − 1)σ², so dividing by `n − 1` makes E[s²] = σ² exactly.' },
    ],
    mathIntuition: 'Because E[Σ(xᵢ − x̄)²] = (n − 1)σ², dividing by `n` yields bias −σ²/n. As n grows very large (e.g., 10,000), n and n−1 barely differ, but for small samples it matters greatly.',
    formulas: [FORMULAS.sampleVariance, FORMULAS.stdDev],
    workedExamples: [
      { title: 'Comparing ÷ n vs ÷ (n−1)', problem: 'Data = `[10, 12, 23, 23, 16]`, mean = 16.8.', steps: ['Squared devs sum = 46.24 + 23.04 + 38.44 + 38.44 + 0.64 = 146.8.', 'Divided by n=5: 29.36.', 'Divided by n−1=4: 36.70.'], result: 'Population-style = 29.36; Unbiased sample s² = 36.70' },
    ],
    codeExample: {
      title: 'Monte Carlo Proof of Bessel’s Correction',
      filename: 'bessel_proof.py',
      code: `import random

random.seed(42)
pop = [random.gauss(100, 15) for _ in range(50_000)]
pop_mean = sum(pop) / len(pop)
true_var = sum((x - pop_mean) ** 2 for x in pop) / len(pop)

var_n, var_n1 = [], []
for _ in range(2000):
    samp = random.sample(pop, 5)
    m = sum(samp) / 5
    sse = sum((x - m) ** 2 for x in samp)
    var_n.append(sse / 5)
    var_n1.append(sse / 4)

print(f"True Population Variance : {true_var:.2f}")
print(f"Avg Sample Var (÷ n)     : {sum(var_n)/len(var_n):.2f}  <-- biased LOW!")
print(f"Avg Sample Var (÷ n-1)   : {sum(var_n1)/len(var_n1):.2f}  <-- matches truth!")`,
      lineByLine: [
        { line: 'pop = [random.gauss(100, 15) ...]', explanation: 'Creates a synthetic population with known true variance ≈ 225.' },
        { line: 'for _ in range(2000): samp = random.sample(pop, 5)', explanation: 'Draws 2,000 tiny samples of size n=5 so bias is super visible.' },
        { line: 'sse / 5  vs  sse / 4', explanation: 'Compares biased ÷n against unbiased Bessel-corrected ÷(n−1).' },
      ],
      expectedOutput: `True Population Variance : 225.73
Avg Sample Var (÷ n)     : 180.52  <-- biased LOW!
Avg Sample Var (÷ n-1)   : 225.65  <-- matches truth!`,
      outputExplanation: 'Dividing by 5 is systematically ~20% too low (4/5 of 225 = 180!), while dividing by 4 lands squarely on the true variance ~225.',
    },
    diagram: { kind: 'bessel-correction', title: 'Why Sample Spread Needs n − 1', caption: 'Because sample points hug their own sample mean x̄ tighter than the true population mean μ, dividing by n underestimates variance by σ²/n.' },
    advantages: ['Eliminates downward estimation bias in small samples.'],
    disadvantages: ['Note that √s² (sample std dev) still has a tiny downward bias by Jensen’s inequality, though s² itself is exact!'],
    whenToUse: ['Whenever estimating population variance from a sample (almost always in data science).'],
    whenNotToUse: ['When you literally hold the entire population of interest (use ÷ N, `ddof=0`).'],
    comparisons: [{ concept: 'NumPy vs Pandas defaults', thisTopic: '`np.var(x)` uses `ddof=0` (÷ N).', relatedTopic: '`pd.Series(x).var()` uses `ddof=1` (÷ n−1).', whenToPrefer: 'Always pass `ddof=1` explicitly in NumPy for samples.' }],
    commonMistakes: [{ mistake: 'Forgetting `ddof=1` in NumPy', fix: 'Write `np.var(arr, ddof=1)` and `np.std(arr, ddof=1)` explicitly.' }],
    bestPractices: ['Always specify `ddof=1` explicitly when documenting variance code.'],
    exercises: [
      { title: 'Compute by Hand', prompt: 'Find sample variance of `[2, 4, 6]`.', hint: 'Mean = 4, sum sq dev = 8, divide by 2.', solutionCode: 'print((4 + 0 + 4) / 2)', solutionExplanation: 'Sample variance s² = 4.0.' },
      { title: 'Change Sample Size', prompt: 'Repeat the simulation above with `n=30` and observe how ÷n and ÷(n−1) get closer.', hint: 'Bias shrinks as 1/n.', solutionCode: 'print("Ratio 29/30 =", round(29/30, 3))', solutionExplanation: 'At n=30, ÷n only underestimates by 3.3%.' },
      { title: 'Check Pandas Default', prompt: 'Verify `statistics.variance([2,4,6])` vs `statistics.pvariance([2,4,6])`.', hint: 'One divides by 2, one by 3.', solutionCode: 'import statistics as s; print(s.variance([2,4,6]), s.pvariance([2,4,6]))', solutionExplanation: '4.0 vs 2.667.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What is `n - 1` called in statistics?', hint: 'Starts with D.', answer: 'Degrees of freedom (Bessel’s correction).' }] },
      { level: 'Intermediate', tasks: [{ question: 'Explain why a single observation (`n = 1`) has undefined sample variance.', hint: 'Look at the denominator.', answer: 'n − 1 = 0 causes division by zero — one point gives zero information about spread.' }] },
      { level: 'Advanced', tasks: [{ question: 'Why is the sample mean unbiased even though sample variance needs n−1?', hint: 'Linearity of expectation.', answer: 'E[Σxᵢ / n] = nμ / n = μ exactly; squaring deviations around x̄ instead of μ subtracts Var(x̄) = σ²/n.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Dividing sample variance by `n - 1` is known as _____ correction.', answer: 'Bessel’s', hint: 'Starts with B.' },
      { sentence: 'In NumPy, pass `ddof=_____` to compute unbiased sample variance.', answer: '1', hint: 'Delta degrees of freedom.' },
    ],
    mcqs: [
      { question: 'Why is `n − 1` used in sample variance?', options: ['Easier arithmetic', 'Prevents downward bias when μ is unknown', 'Makes variance smaller', 'Only for normal data'], correctIndex: 1, explanation: 'Corrects the tight clustering around sample mean x̄.' },
      { question: 'What is NumPy’s default `ddof` in `np.var`?', options: ['0', '1', '2', 'n'], correctIndex: 0, explanation: 'NumPy defaults to 0 (population), unlike Pandas which defaults to 1.' },
      { question: 'For sample size n = 5, ÷n captures what fraction of true σ² on average?', options: ['100%', '80%', '50%', '120%'], correctIndex: 1, explanation: '(n−1)/n = 4/5 = 80%.' },
      { question: 'For `[2, 4, 6]`, sample variance equals:', options: ['2.67', '4.0', '8.0', '2.0'], correctIndex: 1, explanation: '((2-4)² + 0 + (6-4)²)/(3-1) = 8/2 = 4.0.' },
      { question: 'As n approaches ∞, the difference between ÷n and ÷(n−1):', options: ['Explodes', 'Stays at 20%', 'Approaches 0', 'Becomes negative'], correctIndex: 2, explanation: '(n−1)/n → 1 as n grows.' },
    ],
    interviewQuestions: [
      { question: 'Give a 30-second intuitive answer for why sample variance divides by `n − 1`.', answer: 'Because we compute spread around the sample mean x̄ rather than the true population mean μ, deviations are slightly smaller than truth by σ²/n on average. Dividing by n−1 removes that downward bias.', tip: 'Follow up by mentioning the degrees of freedom intuition.' },
      { question: 'What subtle bug occurs when switching between Pandas and NumPy std()?', answer: 'Pandas uses `ddof=1` while NumPy uses `ddof=0`. Always pass `ddof=1` explicitly when consistency matters.', tip: 'Classic data engineering gotcha!' },
      { question: 'If sample variance s² is unbiased for σ², is sample std dev s unbiased for σ?', answer: 'No — because square root is concave, E[s] is slightly below σ by Jensen’s inequality, though the bias is tiny for moderate n.', tip: 'Impressive advanced nuance.' },
    ],
    summary: ['Sample variance uses `n − 1` (Bessel’s correction) to stay unbiased.', 'NumPy defaults to `ddof=0`; Pandas defaults to `ddof=1`.', 'The effect shrinks rapidly as sample size grows.'],
  }),

  'statistics/normal-distribution': defineLesson({
    slug: 'normal-distribution',
    moduleSlug: 'statistics',
    sectionNumber: 22,
    sectionSlug: 'probability-distributions',
    title: 'Normal Distribution',
    subtitle: 'Master the iconic Gaussian bell curve, PDF math, and the 68–95–99.7 empirical rule.',
    difficulty: 'Beginner',
    readTimeMinutes: 12,
    keywords: ['normal distribution', 'gaussian', 'bell curve', '68-95-99.7'],
    objectives: ['Describe a Gaussian fully using μ and σ.', 'Apply the 68–95–99.7 rule to estimate tail probabilities quickly.', 'Distinguish density height f(x) from interval probability area.'],
    introduction: 'Heights, sensor errors, measurement noise, and averages of repeated trials all naturally settle into the iconic bell shape known as the Normal (or Gaussian) distribution.',
    simpleExplanation: 'Most values pile up neatly near the average `μ`. Fewer values appear further away, tapering smoothly and symmetrically on both left and right sides.',
    whyImportant: 'Underpins Z-scores, linear regression residuals, Gaussian Naive Bayes, confidence intervals, and neural weight initialization!',
    analogy: 'Imagine dropping thousands of marbles onto a board of pegs (a Galton board): most bounce near the center bin, very few make all-left or all-right bounces.',
    realWorldApplications: ['Quality manufacturing tolerances (Six Sigma).', 'Standardizing ML features with `StandardScaler`.', 'Modeling residual measurement noise.'],
    conceptualSteps: [
      { title: 'Center parameter μ', detail: 'Shifts the entire bell curve left or right.' },
      { title: 'Spread parameter σ', detail: 'Small σ creates a tall narrow spike; large σ flattens it wide.' },
      { title: 'Empirical rule', detail: '~68% within ±1σ, ~95% within ±2σ, ~99.7% within ±3σ.' },
    ],
    mathIntuition: 'Total area under the bell curve always equals exactly 1.0. Because a single point has width 0, probability is always the integral (area) between two values `a` and `b`.',
    formulas: [FORMULAS.normalPdf, FORMULAS.zScore],
    workedExamples: [{ title: 'IQ Scores (μ=100, σ=15)', problem: 'Roughly what % of scores lie between 70 and 130?', steps: ['70 = 100 − 2(15) = μ − 2σ', '130 = 100 + 2(15) = μ + 2σ', 'Apply 68–95–99.7 rule'], result: 'Approximately 95% of scores.' }],
    codeExample: {
      title: 'Gaussian PDF & Empirical Rule Verification',
      filename: 'normal_dist.py',
      code: `import math, random

def normal_pdf(x, mu=0, sigma=1):
    return (1 / (sigma * math.sqrt(2 * math.pi))) * math.exp(-0.5 * ((x - mu) / sigma) ** 2)

print("PDF at μ=0, σ=1:", round(normal_pdf(0), 4))
print("PDF at ±1σ     :", round(normal_pdf(1), 4))
print("PDF at ±2σ     :", round(normal_pdf(2), 4))

# Verify 68-95-99.7 by simulation
random.seed(7)
samples = [random.gauss(0, 1) for _ in range(20_000)]
for k in [1, 2, 3]:
    pct = 100 * sum(abs(x) <= k for x in samples) / len(samples)
    print(f"Within ±{k}σ : {pct:.2f}%")`,
      lineByLine: [
        { line: 'normal_pdf(x, mu=0, sigma=1)', explanation: 'Exact formula for Gaussian probability density.' },
        { line: 'sum(abs(x) <= k for x in samples)', explanation: 'Counts how many simulated values fall inside ±k standard deviations.' },
      ],
      expectedOutput: `PDF at μ=0, σ=1: 0.3989
PDF at ±1σ     : 0.242
PDF at ±2σ     : 0.054
Within ±1σ : 68.25%
Within ±2σ : 95.46%
Within ±3σ : 99.74%`,
      outputExplanation: 'Simulation matches the classic 68–95–99.7 empirical rule closely.',
    },
    diagram: { kind: 'distribution-normal', title: 'Interactive Normal Distribution Bell Curve', caption: 'Drag the σ slider to watch the peak drop and tails widen while total area stays strictly 1.0.' },
    advantages: ['Completely determined by just 2 numbers (μ, σ).', 'Mathematically tractable and central to the CLT.'],
    disadvantages: ['Underestimates rare "fat tail" events like stock market crashes.'],
    whenToUse: ['Natural symmetric measurements, sample means (via CLT), residual errors.'],
    whenNotToUse: ['Heavily skewed counts or financial crash tails (consider log-normal or Student-t).'],
    comparisons: [{ concept: 'Normal vs Standard Normal', thisTopic: 'N(μ, σ²) with any center and spread.', relatedTopic: 'Z ~ N(0, 1) centered at 0 with σ=1.', whenToPrefer: 'Convert to Z to compare scores across different scales.' }],
    commonMistakes: [{ mistake: 'Calling `normal_pdf(0) = 0.399` a probability', fix: 'Probability is area over an interval, not PDF height.' }],
    bestPractices: ['Inspect histograms or Q-Q plots before assuming normality.'],
    exercises: [
      { title: 'Compute Z-Score', prompt: 'Height 185 cm with μ=170, σ=10. Find Z.', hint: '`(185 - 170) / 10`.', solutionCode: 'print((185 - 170) / 10)', solutionExplanation: '1.5 standard deviations above average.' },
      { title: 'Estimate Tail %', prompt: 'What % lies above μ + 2σ?', hint: 'Half of the remaining 5%.', solutionCode: 'print((100 - 95) / 2)', solutionExplanation: 'About 2.5%.' },
      { title: 'Verify Normalization', prompt: 'Check PDF symmetry: `normal_pdf(1.5) == normal_pdf(-1.5)`.', hint: 'Square makes sign disappear.', solutionCode: 'import math\nf = lambda x: math.exp(-0.5*x*x)/math.sqrt(2*math.pi)\nprint(round(f(1.5),6) == round(f(-1.5),6))', solutionExplanation: 'True — Gaussian is symmetric around μ.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'If test scores follow N(75, 8²), give the 95% range.', hint: 'μ ± 2σ.', answer: '[59, 91].' }] },
      { level: 'Intermediate', tasks: [{ question: 'What happens to the peak height of N(0, σ²) when σ doubles?', hint: 'Check `1 / (σ√2π)`.', answer: 'Peak height cuts in half so total area remains 1.' }] },
      { level: 'Advanced', tasks: [{ question: 'Why is the assumption of Gaussian residuals helpful in linear regression?', hint: 'MLE equivalence.', answer: 'Maximizing Gaussian log-likelihood is mathematically identical to minimizing Mean Squared Error (OLS).' }] },
    ],
    fillInBlanks: [
      { sentence: 'Roughly _____% of observations in a Normal distribution lie within ±2σ of the mean.', answer: '95', hint: '68–__–99.7.' },
      { sentence: 'Standardizing converts any Normal variable into mean 0 and std dev _____.', answer: '1', hint: 'Unit variance.' },
    ],
    mcqs: [
      { question: 'What is the total area under any Normal PDF?', options: ['0', '0.5', '1.0', 'Depends on σ'], correctIndex: 2, explanation: 'All valid PDFs integrate to 1.0.' },
      { question: 'A Z-score of −2.0 means:', options: ['Value is −2', '2 std devs below the mean', 'Error', '2% probability'], correctIndex: 1, explanation: 'Z counts standard deviations from the mean.' },
      { question: 'At x = μ, N(0, 1) density equals roughly:', options: ['0.50', '0.399', '1.00', '0.68'], correctIndex: 1, explanation: '1/√(2π) ≈ 0.3989.' },
      { question: 'Can a PDF value exceed 1.0?', options: ['No, never', 'Yes, for narrow curves with small σ', 'Only for negative x', 'Only for discrete variables'], correctIndex: 1, explanation: 'Density height can exceed 1 as long as total AREA equals 1.' },
      { question: 'In N(100, 15²), 145 corresponds to Z =', options: ['+1', '+2', '+3', '+4'], correctIndex: 2, explanation: '(145−100)/15 = 3.0.' },
    ],
    interviewQuestions: [
      { question: 'Can a PDF value be greater than 1?', answer: 'Yes! Probability density is probability per unit x, not probability itself. A narrow Normal curve with σ = 0.1 peaks near 3.99 while its total area stays strictly 1.0.', tip: 'Classic stat trick question!' },
      { question: 'Why is normality so common in nature and ML?', answer: 'By the Central Limit Theorem, summing many small independent effects converges toward a bell curve.', tip: 'Link directly to CLT.' },
      { question: 'What happens if you assume normality on fat-tailed financial returns?', answer: 'You drastically underestimate extreme crash probabilities. Use Student-t or empirical quantiles instead.', tip: 'Strong risk-awareness point.' },
    ],
    summary: ['Defined by center μ and spread σ.', '68% (±1σ), 95% (±2σ), 99.7% (±3σ).', 'Total area is 1.0; Z = (x − μ)/σ standardizes any value.'],
  }),
};
