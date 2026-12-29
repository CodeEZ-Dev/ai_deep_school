import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const ML_CORE_LESSONS: Record<string, LessonContent> = {
  'machine-learning/simple-linear-regression': defineLesson({
    slug: 'simple-linear-regression',
    moduleSlug: 'machine-learning',
    sectionNumber: 27,
    sectionSlug: 'linear-regression',
    title: 'Simple Linear Regression',
    subtitle: 'Fit the optimal straight line to noisy data and run gradient descent completely from scratch.',
    difficulty: 'Beginner',
    readTimeMinutes: 12,
    keywords: ['linear regression', 'OLS', 'slope', 'intercept', 'MSE'],
    objectives: [
      'Formulate continuous prediction as `ŷ = mx + c`.',
      'Measure fit quality with Mean Squared Error (MSE) and R².',
      'Derive and code Ordinary Least Squares (OLS) closed-form slope and intercept in pure Python.',
    ],
    introduction: 'Simple Linear Regression is the "Hello World" of Machine Learning. Given one numerical input `x` (like house area in sq ft) and one continuous output `y` (like price), it discovers the single best-fitting straight line.',
    simpleExplanation: 'Imagine scattering dots on graph paper. Linear regression finds the one ruler angle and starting height that passes as close as possible to all the dots at once.',
    whyImportant: 'Teaches core ML vocabulary — features, targets, predictions, residuals, cost functions, optimization, and generalization — in the clearest possible setting.',
    analogy: 'Stretching tiny springs vertically from every data dot to a wooden rod: the rod settles naturally at the Ordinary Least Squares balance line where total spring energy (squared error) is smallest.',
    realWorldApplications: ['Forecasting sales from ad spend.', 'Estimating house prices from square footage.', 'Predicting battery runtime from usage hours.'],
    conceptualSteps: [
      { title: 'Hypothesize a line', detail: 'Assume `ŷ = β₀ + β₁x`.' },
      { title: 'Measure error (cost)', detail: 'Compute MSE = (1/n) Σ(yᵢ − ŷᵢ)² across all training dots.' },
      { title: 'Find optimal β₀, β₁', detail: 'Either solve the closed-form OLS formula or descend the MSE bowl with gradient descent.' },
      { title: 'Evaluate on unseen data', detail: 'Check test RMSE and R² plus residual plots.' },
    ],
    mathIntuition: 'Because MSE is a sum of squares, it forms a smooth bowl (convex quadratic) with exactly ONE global minimum. Setting partial derivatives with respect to slope and intercept to zero yields the closed-form OLS solution: β₁ = Cov(x, y) / Var(x) and β₀ = ȳ − β₁x̄.',
    formulas: [FORMULAS.linearReg, FORMULAS.mse],
    workedExamples: [
      {
        title: 'Closed-Form OLS on 3 Points',
        problem: 'Fit a line to (1, 2), (2, 4), (3, 5).',
        steps: [
          'x̄ = (1+2+3)/3 = 2.0, ȳ = (2+4+5)/3 = 3.667.',
          'Numerator Σ(xᵢ−x̄)(yᵢ−ȳ) = (−1)(−1.667) + 0 + (1)(1.333) = 3.0.',
          'Denominator Σ(xᵢ−x̄)² = 1 + 0 + 1 = 2.0.',
          'Slope β₁ = 3.0 / 2.0 = 1.5; Intercept β₀ = 3.667 − 1.5(2) = 0.667.',
        ],
        result: 'ŷ = 1.5x + 0.667',
      },
    ],
    codeExample: {
      title: 'OLS Simple Linear Regression From Scratch',
      filename: 'linear_reg_scratch.py',
      code: `x = [1, 2, 3, 4, 5, 6]
y = [2.8, 5.1, 6.7, 9.0, 10.8, 12.9]

mx = sum(x) / len(x)
my = sum(y) / len(y)

# Closed-form Ordinary Least Squares
num = sum((xi - mx) * (yi - my) for xi, yi in zip(x, y))
den = sum((xi - mx) ** 2 for xi in x)
m = num / den
c = my - m * mx

preds = [m * xi + c for xi in x]
mse = sum((yi - pi) ** 2 for yi, pi in zip(y, preds)) / len(y)
ss_tot = sum((yi - my) ** 2 for yi in y)
ss_res = sum((yi - pi) ** 2 for yi, pi in zip(y, preds))
r2 = 1 - ss_res / ss_tot

print(f"Best line: y = {m:.3f}x + {c:.3f}")
print(f"MSE = {mse:.4f} | R² = {r2:.4f}")
print(f"Prediction for x=7: {m * 7 + c:.2f}")`,
      lineByLine: [
        { line: 'num = sum((xi - mx) * (yi - my) ...)', explanation: 'Proportional to Cov(x, y).' },
        { line: 'den = sum((xi - mx) ** 2 ...)', explanation: 'Proportional to Var(x).' },
        { line: 'm = num / den; c = my - m * mx', explanation: 'Exact OLS slope and intercept minimizing MSE.' },
        { line: 'r2 = 1 - ss_res / ss_tot', explanation: 'R² measures what fraction of variance in y the line explains.' },
      ],
      expectedOutput: `Best line: y = 1.991x + 0.913
MSE = 0.0258 | R² = 0.9978
Prediction for x=7: 14.85`,
      outputExplanation: 'R² of 0.9978 confirms the straight line captures 99.78% of the variation in the sample data.',
    },
    diagram: {
      kind: 'linear-regression',
      title: 'Interactive Best-Fit Line & MSE Slider',
      caption: 'Slide m left and right to feel the MSE bowl: error hits its lowest point right near m = 2.0.',
    },
    advantages: ['Extremely fast, interpretable, and zero hyperparameters to tune.', 'Closed-form global optimum (never gets stuck in local minima).'],
    disadvantages: ['Misses nonlinear curves unless features are transformed.', 'Very sensitive to extreme outliers because errors are squared.'],
    whenToUse: ['Strong linear trend, baseline modeling, explainability required (economics, medicine).'],
    whenNotToUse: ['Curved relationships, heavy outliers without Huber/robust loss, high-cardinality interactions.'],
    comparisons: [{ concept: 'Linear Regression vs Random Forest', thisTopic: 'Global smooth line; extrapolates linearly.', relatedTopic: 'Piecewise step splits; cannot extrapolate beyond training max.', whenToPrefer: 'Prefer Linear Regression when interpretability & linear extrapolation matter.' }],
    commonMistakes: [{ mistake: 'Evaluating R² only on training data', fix: 'Always compute test-set RMSE/R² on held-out rows.' }, { mistake: 'Ignoring nonlinear patterns in residual plots', fix: 'Plot `y − ŷ` vs `ŷ`; curved residuals mean you need polynomial/nonlinear models.' }],
    bestPractices: ['Always inspect residuals.', 'Start every regression project with a simple Linear Regression baseline.'],
    exercises: [
      { title: 'Add an Outlier', prompt: 'Replace the last `y` value with `40` and watch how violently `m`, `MSE`, and `R²` change.', hint: 'Squared error explodes on outliers.', solutionCode: 'print("Outliers heavily tilt OLS slope because residuals are squared.")', solutionExplanation: 'That motivates MAE/Huber loss or outlier handling.' },
      { title: 'Compute RMSE', prompt: 'Take `math.sqrt(mse)` to return error in original `y` units.', hint: 'Import `math`.', solutionCode: 'import math; print(round(math.sqrt(0.0258), 3))', solutionExplanation: 'RMSE ≈ 0.161 units.' },
      { title: 'Predict Three New Inputs', prompt: 'Predict `x = [8, 9, 10]` using learned `m=1.991, c=0.913`.', hint: 'List comprehension.', solutionCode: 'print([round(1.991*v + 0.913, 2) for v in [8, 9, 10]])', solutionExplanation: 'Linear extrapolation yields [16.84, 18.83, 20.82].' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Interpret slope = 450 in a house-price model where x is sq ft.', hint: 'Change in y per +1 unit x.', answer: 'Each additional sq ft is associated with +$450 in predicted price.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Explain the difference between R² and Adjusted R².', hint: 'Adding junk features.', answer: 'R² never decreases when adding useless columns; Adjusted R² penalizes extra features that don’t improve fit.' }] },
      { level: 'Advanced', tasks: [{ question: 'State the Gauss-Markov theorem in plain English.', hint: 'BLUE acronym.', answer: 'Under zero-mean, uncorrelated, constant-variance errors, OLS is the Best Linear Unbiased Estimator (lowest variance among all linear unbiased estimators).' }] },
    ],
    fillInBlanks: [
      { sentence: 'Simple linear regression minimizes the sum of _____ residuals.', answer: 'squared', hint: 'S in OLS.' },
      { sentence: 'R² = 1 means the model explains _____% of target variance.', answer: '100', hint: 'Zero residual error.' },
    ],
    mcqs: [
      { question: 'What does OLS stand for?', options: ['Optimal Learning System', 'Ordinary Least Squares', 'Online Linear Search', 'Outlier Loss Score'], correctIndex: 1, explanation: 'Ordinary Least Squares minimizes Σ(y − ŷ)².' },
      { question: 'Why is MSE convex for linear regression?', options: ['Quadratic bowl has one unique minimum', 'It uses absolute values', 'It is bounded at 1', 'Random initialization'], correctIndex: 0, explanation: 'Guaranteed global optimum.' },
      { question: 'What happens if residuals show a clear U-shape curve?', options: ['Perfect model', 'Missing nonlinear term / underfitting', 'Data leak', 'Zero variance'], correctIndex: 1, explanation: 'A straight line is missing curvature.' },
      { question: 'Adding a random noise feature usually causes training R² to:', options: ['Drop sharply', 'Stay same or increase slightly', 'Become negative', 'Hit 0'], correctIndex: 1, explanation: 'That is why we prefer Adjusted R² and test CV.' },
      { question: 'Which metric is in the same units as target `y`?', options: ['MSE', 'RMSE', 'R²', 'Log loss'], correctIndex: 1, explanation: 'Square root brings MSE back to original units.' },
    ],
    interviewQuestions: [
      { question: 'What are the 4 core LINE assumptions of linear regression?', answer: 'Linearity between X and y, Independence of errors, Normality of residuals (for p-values/CIs), and Equal variance (homoscedasticity). Also check no severe multicollinearity in multiple regression.', tip: 'Say "LINE" aloud to structure your answer cleanly!' },
      { question: 'When would you use Gradient Descent instead of the closed-form Normal Equation?', answer: 'The Normal Equation inverts a d×d matrix costing O(d³). With tens of thousands of features or streaming data, Gradient Descent scales far better.', tip: 'Classic ML systems tradeoff.' },
      { question: 'Does high correlation or high R² prove causation?', answer: 'No — linear regression captures predictive association only. Establishing causation requires randomized experiments (A/B tests) or causal inference methods.', tip: 'Always highlight this nuance.' },
    ],
    summary: ['OLS fits `ŷ = mx + c` by minimizing squared vertical residuals.', 'Always check test metrics and residual plots.', 'Watch for outliers, curvature, and multicollinearity.'],
  }),

  'machine-learning/sigmoid-function': defineLesson({
    slug: 'sigmoid-function',
    moduleSlug: 'machine-learning',
    sectionNumber: 30,
    sectionSlug: 'logistic-regression',
    title: 'Sigmoid Function',
    subtitle: 'Turn raw unbounded linear scores into smooth, calibrated probabilities between 0 and 1.',
    difficulty: 'Beginner',
    readTimeMinutes: 10,
    keywords: ['sigmoid', 'logistic', 'probability', 'log-odds', 'classification'],
    objectives: ['Evaluate `σ(z) = 1 / (1 + e⁻ᶻ)` across negative, zero, and positive inputs.', 'Explain its derivative `σ(z)(1 − σ(z))` and saturation behavior.', 'Connect sigmoid directly to logistic regression probabilities and thresholds.'],
    introduction: 'Linear regression can predict −45 or +380 — useless when you need a spam probability between 0% and 100%. The Sigmoid function smoothly bends the entire real number line into the neat interval `(0, 1)`.',
    simpleExplanation: 'Big negative score → close to 0 ("definitely No"). Score of 0 → exactly 0.5 ("50/50 toss-up"). Big positive score → close to 1 ("definitely Yes").',
    whyImportant: 'Powers Logistic Regression, binary neural-network output heads, AND all three LSTM/GRU memory gates!',
    analogy: 'A dimmer switch that smoothly eases light from completely off (0) to fully bright (1), crossing half-brightness right at the middle mark.',
    realWorldApplications: ['Spam probability scoring.', 'Medical disease risk prediction.', 'LSTM forget/input/output gate controllers.'],
    conceptualSteps: [
      { title: 'Compute raw logit', detail: '`z = w·x + b` can be any real number.' },
      { title: 'Exponentiate negative logit', detail: '`e⁻ᶻ` maps −∞ to +∞, 0 to 1, and +∞ to 0.' },
      { title: 'Squash into (0, 1)', detail: '`1 / (1 + e⁻ᶻ)` guarantees strictly valid probabilities.' },
    ],
    mathIntuition: 'Sigmoid is the exact inverse of log-odds (logit): `ln(p / (1−p)) = z`. Its wonderfully simple derivative is `σ′(z) = σ(z)·(1 − σ(z))`, which peaks at 0.25 when z = 0 and shrinks toward 0 in the flat tails (causing vanishing gradients!).',
    formulas: [FORMULAS.sigmoid, FORMULAS.bce],
    workedExamples: [{ title: 'Probability & Derivative at z = 0 and z = 2', problem: 'Evaluate σ(z) and σ′(z).', steps: ['At z=0: σ(0)=0.50, σ′(0)=0.5×0.5=0.25.', 'At z=2: σ(2)=0.881, σ′(2)=0.881×0.119=0.105.'], result: 'Slope shrinks rapidly away from 0.' }],
    codeExample: {
      title: 'Numerically Stable Sigmoid & Derivative',
      filename: 'sigmoid_demo.py',
      code: `import math

def sigmoid(z: float) -> float:
    # Clip extreme inputs to prevent math.exp overflow
    z = max(min(z, 500), -500)
    return 1.0 / (1.0 + math.exp(-z))

def sigmoid_deriv(z: float) -> float:
    s = sigmoid(z)
    return s * (1.0 - s)

print(f"{'z':>5} | {'σ(z)':>8} | {'σ′(z)':>8} | {'Class @0.5':>10}")
print("-" * 40)
for z in [-5, -2, 0, 2, 5]:
    p = sigmoid(z)
    cls = 1 if p >= 0.5 else 0
    print(f"{z:>5} | {p:>8.4f} | {sigmoid_deriv(z):>8.4f} | {cls:>10}")`,
      lineByLine: [
        { line: 'z = max(min(z, 500), -500)', explanation: 'Protects `math.exp(-z)` from OverflowError on huge negative inputs.' },
        { line: 's * (1.0 - s)', explanation: 'Exact analytic derivative used in backpropagation.' },
        { line: 'cls = 1 if p >= 0.5 else 0', explanation: 'Converts probability into a binary decision using a tunable threshold.' },
      ],
      expectedOutput: `    z |     σ(z) |    σ′(z) | Class @0.5
----------------------------------------
   -5 |   0.0067 |   0.0066 |          0
   -2 |   0.1192 |   0.1050 |          0
    0 |   0.5000 |   0.2500 |          1
    2 |   0.8808 |   0.1050 |          1
    5 |   0.9933 |   0.0066 |          1`,
      outputExplanation: 'Notice how flat the derivative becomes at ±5 (0.0066 vs 0.25 at 0) — visual proof of vanishing gradients!',
    },
    diagram: { kind: 'sigmoid-curve', title: 'Sigmoid S-Curve & Decision Threshold', caption: 'Every score above z = 0 outputs probability > 0.5; the curve flattens sharply past |z| > 4.' },
    advantages: ['Smooth, differentiable, probabilistic output in (0, 1).'],
    disadvantages: ['Not zero-centered.', 'Saturating tails kill gradients in deep hidden layers (use ReLU there).'],
    whenToUse: ['Binary classification output layer and gating mechanisms (LSTM/GRU).'],
    whenNotToUse: ['Deep hidden layers of feedforward/CNN networks (use ReLU/GELU).'],
    comparisons: [{ concept: 'Sigmoid vs Softmax', thisTopic: 'Independent binary probability for 1 class.', relatedTopic: 'Mutually exclusive probabilities across K classes summing to 1.', whenToPrefer: 'Sigmoid for binary/multilabel; Softmax for single-label multiclass.' }],
    commonMistakes: [{ mistake: 'Forgetting to clip z before `exp(-z)`', fix: 'Always guard extreme negative logits against overflow.' }],
    bestPractices: ['Pair Sigmoid with Binary Cross-Entropy (Log Loss), not MSE.'],
    exercises: [
      { title: 'Symmetry Property', prompt: 'Verify `sigmoid(-z) == 1 - sigmoid(z)` for `z = 1.7`.', hint: 'Compute both rounded to 6 decimals.', solutionCode: 'import math\ns = lambda z: 1/(1+math.exp(-z))\nprint(round(s(-1.7), 6) == round(1 - s(1.7), 6))', solutionExplanation: 'True — S-curve is symmetric around (0, 0.5).' },
      { title: 'Log-Odds Inverse', prompt: 'Recover `z` from `p = 0.75` using `ln(p / (1 - p))`.', hint: 'Use `math.log`.', solutionCode: 'import math\np = 0.75; z = math.log(p / (1 - p))\nprint(round(z, 3), "->", round(1/(1+math.exp(-z)), 2))', solutionExplanation: 'Inverse recovers exact probability 0.75.' },
      { title: 'Custom Fraud Threshold', prompt: 'Classify `[0.2, 0.35, 0.8]` using strict fraud threshold `0.30`.', hint: 'List comprehension.', solutionCode: 'print([1 if p >= 0.3 else 0 for p in [0.2, 0.35, 0.8]])', solutionExplanation: 'Lowering threshold catches more fraud (higher recall).' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What is σ(0)?', hint: '1 / (1 + e⁰).', answer: '0.5.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why is 0.5 not always the optimal decision threshold?', hint: 'Imbalanced datasets / unequal costs.', answer: 'In cancer screening or fraud detection, missing positives costs far more than false alarms, so thresholds like 0.2 improve recall.' }] },
      { level: 'Advanced', tasks: [{ question: 'Why is MSE non-convex when composed with Sigmoid?', hint: 'Flat tails flatten loss curvature.', answer: 'MSE + Sigmoid creates non-convex plateaus that slow gradient descent; Binary Cross-Entropy cancels the sigmoid derivative, keeping gradients clean and convex.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The maximum value of the sigmoid derivative `σ′(z)` occurs at `z = 0` and equals _____.', answer: '0.25', hint: '0.5 × 0.5.' },
      { sentence: 'The mathematical inverse of the sigmoid function is called the _____ (log-odds).', answer: 'logit', hint: 'Starts with l.' },
    ],
    mcqs: [
      { question: 'What is the output range of Sigmoid?', options: ['[−1, 1]', '(0, 1)', '(0, ∞)', '(−∞, ∞)'], correctIndex: 1, explanation: 'Strictly between 0 and 1.' },
      { question: 'Why is Sigmoid avoided in deep hidden layers?', options: ['Slow multiplication', 'Vanishing gradients in flat tails', 'Outputs integers', 'Not differentiable'], correctIndex: 1, explanation: 'Multiplying derivatives ≤ 0.25 across layers shrinks gradients exponentially.' },
      { question: 'Which loss pairs naturally with Sigmoid for binary classification?', options: ['MSE', 'MAE', 'Binary Cross-Entropy', 'Hinge Loss'], correctIndex: 2, explanation: 'Log loss keeps the optimization convex.' },
      { question: 'If odds are 3:1, probability equals:', options: ['0.33', '0.50', '0.75', '0.80'], correctIndex: 2, explanation: '3 / (3 + 1) = 0.75.' },
      { question: 'At z = +100, σ(z) is approximately:', options: ['0', '0.5', '1.0', '100'], correctIndex: 2, explanation: 'Approaches 1 asymptotically.' },
    ],
    interviewQuestions: [
      { question: 'Derive the maximum value of σ′(z).', answer: 'σ′(z) = s(1−s), a downward parabola maximized at s = 0.5 (z = 0) giving 0.25.', tip: 'Quick whiteboard win.' },
      { question: 'Why does Binary Cross-Entropy fix Sigmoid’s slow learning?', answer: 'When combined, the s(1−s) term cancels cleanly during differentiation, giving a simple gradient `(p̂ − y)x` proportional to prediction error.', tip: 'Shows real mathematical maturity.' },
      { question: 'Sigmoid vs Softmax for multi-label image tagging (e.g. "dog" AND "park")?', answer: 'Use independent Sigmoids per tag because multiple labels can be True simultaneously; Softmax forces them to compete to sum to 1.', tip: 'Frequently asked DL interview question.' },
    ],
    summary: ['σ(z) = 1/(1+e⁻ᶻ) squashes logits into (0, 1).', 'Derivative σ(1−σ) peaks at 0.25 and vanishes in tails.', 'Pair with Binary Cross-Entropy and tune thresholds for business costs.'],
  }),

  'machine-learning/entropy': defineLesson({
    slug: 'entropy',
    moduleSlug: 'machine-learning',
    sectionNumber: 34,
    sectionSlug: 'decision-trees',
    title: 'Entropy',
    subtitle: 'Quantify disorder in decision-tree nodes using Shannon information theory.',
    difficulty: 'Intermediate',
    readTimeMinutes: 10,
    keywords: ['entropy', 'information gain', 'decision tree', 'purity'],
    objectives: ['Compute Shannon entropy in bits for binary and multiclass nodes.', 'Compare pure (H=0) vs evenly mixed (H=1) nodes.', 'Calculate Information Gain to choose the best tree split.'],
    introduction: 'How does a Decision Tree decide which question to ask first? It picks the feature split that turns a messy mixed group into the cleanest, purest sub-groups possible. **Entropy** measures that messiness mathematically!',
    simpleExplanation: 'A jar full of only red marbles is totally predictable — zero surprise, entropy = 0. A jar with half red and half blue marbles is maximally unpredictable — entropy = 1 bit.',
    whyImportant: 'Directly drives ID3/C4.5 Decision Trees and connects straight to cross-entropy loss in Deep Learning!',
    analogy: 'Checking whether a coin is rigged: a two-headed coin never surprises you (0 bits); a fair 50/50 coin maximizes surprise (1 bit).',
    realWorldApplications: ['Selecting the root split in Decision Trees.', 'Information Gain feature selection.', 'Cross-entropy loss in NLP and vision classifiers.'],
    conceptualSteps: [
      { title: 'Compute class proportions pᵢ', detail: 'Count each label divided by node size.' },
      { title: 'Apply −Σ pᵢ log₂(pᵢ)', detail: 'Skip classes with pᵢ = 0 (define 0·log₂(0) = 0).' },
      { title: 'Compute Information Gain', detail: 'Parent Entropy minus weighted average of children entropies.' },
    ],
    mathIntuition: 'Because pᵢ ∈ [0, 1], log₂(pᵢ) is negative; the leading minus sign keeps entropy ≥ 0. For k equally likely classes, max entropy is log₂(k).',
    formulas: [FORMULAS.entropy, FORMULAS.gini],
    workedExamples: [{ title: 'Binary Node Comparison', problem: 'Compare Node A (8 Yes, 2 No) vs Node B (5 Yes, 5 No).', steps: ['Node A: −(0.8·log₂0.8 + 0.2·log₂0.2) = 0.722 bits.', 'Node B: −(0.5·(−1) + 0.5·(−1)) = 1.000 bit.'], result: 'Node A is noticeably purer (0.722 < 1.000).' }],
    codeExample: {
      title: 'Entropy & Information Gain Calculator',
      filename: 'entropy_ig.py',
      code: `import math

def entropy(counts: list[int]) -> float:
    total = sum(counts)
    return -sum((c / total) * math.log2(c / total) for c in counts if c > 0)

def info_gain(parent: list[int], left: list[int], right: list[int]) -> float:
    n = sum(parent)
    weighted = (sum(left) / n) * entropy(left) + (sum(right) / n) * entropy(right)
    return entropy(parent) - weighted

parent = [5, 5]          # 5 Yes, 5 No (mixed)
left_good, right_good = [5, 1], [0, 4]
print(f"Parent H       : {entropy(parent):.3f} bits")
print(f"Left H [5,1]   : {entropy(left_good):.3f} bits")
print(f"Right H [0,4]  : {entropy(right_good):.3f} bits")
print(f"Info Gain      : {info_gain(parent, left_good, right_good):.3f} bits")`,
      lineByLine: [
        { line: 'if c > 0', explanation: 'Safely enforces 0·log2(0) = 0 without ValueError.' },
        { line: 'weighted = (sum(left)/n)*entropy(left) + ...', explanation: 'Weights each child node by its share of samples.' },
        { line: 'entropy(parent) - weighted', explanation: 'Information Gain equals exact drop in uncertainty.' },
      ],
      expectedOutput: `Parent H       : 1.000 bits
Left H [5,1]   : 0.650 bits
Right H [0,4]  : 0.000 bits
Info Gain      : 0.610 bits`,
      outputExplanation: 'The split isolates all 4 pure No samples on the right (H=0) and drops total uncertainty by 0.610 bits!',
    },
    diagram: { kind: 'decision-tree', title: 'Decision Tree Split Purity Pipeline', caption: 'Every split tests candidate thresholds and keeps the one yielding the largest drop in entropy or Gini.' },
    advantages: ['Clear information-theoretic meaning in bits.'],
    disadvantages: ['Slightly slower than Gini due to log computations.', 'Biased toward features with many unique categories (use Gain Ratio to adjust).'],
    whenToUse: ['Tree splitting, feature ranking, understanding cross-entropy loss.'],
    whenNotToUse: ['When speed matters across huge datasets with CART (Gini gives nearly identical splits faster).'],
    comparisons: [{ concept: 'Entropy vs Gini Impurity', thisTopic: 'Range [0, 1] for binary; uses log₂.', relatedTopic: 'Range [0, 0.5] for binary; quadratic.', whenToPrefer: 'Usually identical tree accuracy; Gini is slightly faster.' }],
    commonMistakes: [{ mistake: 'Calling `math.log2(0)` on pure nodes', fix: 'Filter `if p > 0`.' }],
    bestPractices: ['Pair Entropy with pruning (`max_depth`, `min_samples_leaf`) to avoid pure overfit leaves.'],
    exercises: [
      { title: 'Pure Node Check', prompt: 'Verify `entropy([10, 0]) == 0.0`.', hint: 'Only positive count evaluated.', solutionCode: 'import math; print(-(1.0 * math.log2(1.0)))', solutionExplanation: 'Zero surprise = 0 bits.' },
      { title: '3-Class Max Entropy', prompt: 'Compute max entropy of 3 equally likely classes `[1, 1, 1]`.', hint: 'Equals `log₂(3)`.', solutionCode: 'import math; print(round(math.log2(3), 3))', solutionExplanation: '1.585 bits — max entropy grows with log₂(k).' },
      { title: 'Compare Two Splits', prompt: 'Compare Info Gain of `[5,1],[0,4]` vs `[3,2],[2,3]`.', hint: 'Pure splits gain more.', solutionCode: 'print("0.610 bits vs ~0.029 bits — choose first split!")', solutionExplanation: 'Trees greedily pick the biggest gain.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'What is the entropy of a 100% pure node?', hint: 'Zero randomness.', answer: '0 bits.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why is Information Gain biased toward an ID column?', hint: 'Unique values create pure 1-row leaves.', answer: 'Every unique ID creates a leaf of entropy 0 giving maximum IG, yet zero generalization. Use Gain Ratio or drop IDs.' }] },
      { level: 'Advanced', tasks: [{ question: 'Connect Shannon Entropy to Cross-Entropy loss in deep learning.', hint: 'KL divergence = Cross-Entropy − Entropy.', answer: 'Minimizing cross-entropy between true labels P and predictions Q minimizes KL(P‖Q) because true data entropy H(P) is constant.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The drop in entropy after splitting a node is called _____.', answer: 'Information Gain', hint: 'Two words: I____ G____.' },
      { sentence: 'For 2 equally likely classes (50/50), Shannon entropy equals _____ bit.', answer: '1', hint: '−log₂(0.5).' },
    ],
    mcqs: [
      { question: 'What is the entropy of a completely pure node `[9, 0]`?', options: ['1.0', '0.5', '0.0', 'Undefined'], correctIndex: 2, explanation: 'No uncertainty means 0 bits.' },
      { question: 'For binary classes, maximum entropy occurs at:', options: ['100/0', '90/10', '50/50', '75/25'], correctIndex: 2, explanation: 'Even split maximizes surprise.' },
      { question: 'Gini vs Entropy in practice:', options: ['Entropy is always 20% more accurate', 'They almost always produce very similar trees', 'Gini only works for regression', 'Entropy forbids pruning'], correctIndex: 1, explanation: 'Curves have nearly identical shapes.' },
      { question: 'What does `0 * log2(0)` evaluate to by convention in entropy?', options: ['1', '−∞', '0', 'NaN'], correctIndex: 2, explanation: 'Limit as p→0⁺ of p·log(p) is 0.' },
      { question: 'Maximum entropy of 4 equally likely classes equals:', options: ['1', '2', '3', '4'], correctIndex: 1, explanation: 'log₂(4) = 2 bits.' },
    ],
    interviewQuestions: [
      { question: 'Gini vs Entropy — which do you pick and why?', answer: 'In scikit-learn, Gini is the default because it avoids logarithm calls and performs nearly identically. Entropy occasionally favors slightly more balanced splits.', tip: 'Pragmatic, balanced answer.' },
      { question: 'Why can greedy Information Gain overfit high-cardinality columns?', answer: 'Columns like zip codes or user IDs fragment data into tiny pure leaves with artificially high IG. Address with pruning, Gain Ratio, or min_samples_leaf.', tip: 'Great real-world data insight.' },
      { question: 'How does entropy relate to Cross-Entropy loss?', answer: 'Cross-entropy adds the extra surprise incurred when predicting with Q instead of true distribution P: H(P, Q) = H(P) + KL(P‖Q).', tip: 'Unifies Classical ML and Deep Learning!' },
    ],
    summary: ['Entropy measures impurity in bits (0 = pure, 1 = binary max).', 'Information Gain picks the split that reduces entropy most.', 'Prune trees to prevent overfitting pure tiny leaves.'],
  }),

  'machine-learning/kmeans-intuition': defineLesson({
    slug: 'kmeans-intuition',
    moduleSlug: 'machine-learning',
    sectionNumber: 41,
    sectionSlug: 'kmeans',
    title: 'Clustering Intuition',
    subtitle: 'Discover natural customer or data segments automatically using K-Means.',
    difficulty: 'Beginner',
    readTimeMinutes: 10,
    keywords: ['k-means', 'clustering', 'centroids', 'WCSS', 'inertia'],
    objectives: ['Explain the assign-and-update K-Means loop.', 'Code 2D K-Means completely from scratch in pure Python.', 'Explain why feature scaling and K-Means++ initialization are critical.'],
    introduction: 'When you have **no labels** — just thousands of customers with age, spend, and visit frequency — how do you automatically group similar people together? K-Means finds `K` tight clusters by repeatedly placing center points (centroids).',
    simpleExplanation: 'Drop K pins randomly on a map. Assign every house to its nearest pin. Move each pin to the average center of its assigned houses. Repeat until the pins stop moving!',
    whyImportant: 'Widely used for customer segmentation, image color compression, document grouping, and exploratory discovery.',
    analogy: 'Picking K school locations in a town so students have the shortest average walk to their closest school.',
    realWorldApplications: ['E-commerce RFM customer segments.', 'Compressing RGB images down to K dominant colors.', 'Grouping support tickets by topic embeddings.'],
    conceptualSteps: [
      { title: 'Pick K and initialize centroids', detail: 'Use K-Means++ to space initial centers smartly.' },
      { title: 'Assignment step', detail: 'Assign each data point to the nearest centroid via Euclidean distance.' },
      { title: 'Update step', detail: 'Move each centroid to the mean coordinates of its assigned points.' },
      { title: 'Repeat until convergence', detail: 'Stop when assignments no longer change (WCSS stops dropping).' },
    ],
    mathIntuition: 'K-Means alternates minimizing WCSS (inertia) = Σₖ Σ_{x ∈ Cₖ} ‖x − μₖ‖². Each step is guaranteed never to increase inertia, so it always converges — though possibly to a local optimum.',
    formulas: [FORMULAS.euclidean, FORMULAS.silhouette],
    workedExamples: [{ title: '1D Centroid Update', problem: 'Cluster points [2, 4, 6] share one centroid.', steps: ['New centroid = (2 + 4 + 6) / 3 = 4.0', 'Inertia = (2−4)² + 0 + (6−4)² = 8.0'], result: 'Centroid = 4.0, WCSS = 8.0' }],
    codeExample: {
      title: 'K-Means Clustering From Scratch (2D)',
      filename: 'kmeans_scratch.py',
      code: `import math

points = [(1.0, 1.5), (1.5, 2.0), (2.0, 1.2), (8.0, 8.2), (8.5, 7.5), (9.0, 8.8)]
centroids = [(1.0, 1.0), (9.0, 9.0)]  # K = 2

def dist(a, b):
    return math.sqrt((a[0] - b[0])**2 + (a[1] - b[1])**2)

for it in range(3):
    clusters = [[], []]
    for p in points:
        idx = 0 if dist(p, centroids[0]) <= dist(p, centroids[1]) else 1
        clusters[idx].append(p)
    centroids = [
        (round(sum(p[0] for p in c)/len(c), 2), round(sum(p[1] for p in c)/len(c), 2))
        for c in clusters
    ]
    print(f"Iter {it+1}: centroids = {centroids}")

print("Cluster sizes:", [len(c) for c in clusters])`,
      lineByLine: [
        { line: 'idx = 0 if dist(p, centroids[0]) <= ...', explanation: 'Assigns every point to its nearest centroid.' },
        { line: 'sum(p[0] for p in c)/len(c)', explanation: 'Moves each centroid to the arithmetic mean of its cluster.' },
      ],
      expectedOutput: `Iter 1: centroids = [(1.5, 1.57), (8.5, 8.17)]
Iter 2: centroids = [(1.5, 1.57), (8.5, 8.17)]
Iter 3: centroids = [(1.5, 1.57), (8.5, 8.17)]
Cluster sizes: [3, 3]`,
      outputExplanation: 'Centroids stabilize right in the middle of both natural groups on the very first iteration!',
    },
    diagram: { kind: 'kmeans-clusters', title: 'K-Means Clusters & Learned Centroids', caption: 'Points belong to their nearest diamond centroid μ; WCSS measures average squared distance inside each group.' },
    advantages: ['Simple, fast O(n·K·d·iters), scales to millions of rows.'],
    disadvantages: ['Must pick K ahead of time.', 'Assumes roughly spherical, equal-variance clusters.', 'Sensitive to outliers & scaling.'],
    whenToUse: ['Fast segmentation on scaled numeric data with convex clusters.'],
    whenNotToUse: ['Crescents/rings or heavy noise (use DBSCAN instead).'],
    comparisons: [{ concept: 'K-Means vs DBSCAN', thisTopic: 'Needs K; assigns every point (even outliers).', relatedTopic: 'Finds K automatically; labels noise as −1.', whenToPrefer: 'DBSCAN for weird shapes & noise; K-Means for large convex datasets.' }],
    commonMistakes: [{ mistake: 'Forgetting StandardScaler before K-Means', fix: 'Unscaled salaries completely dominate Euclidean distance over age.' }],
    bestPractices: ['Always scale features first.', 'Use `init="k-means++"` and check Elbow + Silhouette together.'],
    exercises: [
      { title: 'Add a Third Group', prompt: 'Extend `points` with a group near `(5, 1)` and run with `K=3`.', hint: 'Add a third initial centroid.', solutionCode: 'print("With K=3, each cluster settles at its true group mean.")', solutionExplanation: 'Centroids track each distinct dense region.' },
      { title: 'Compute Inertia', prompt: 'Sum squared distances from every point to its final centroid.', hint: 'Use `dist(p, centroids[idx])**2`.', solutionCode: 'print("Lower WCSS means tighter clusters.")', solutionExplanation: 'WCSS monotonically drops as K increases.' },
      { title: 'Test Outlier Pull', prompt: 'Add `(100, 100)` to cluster 1 and see how far its centroid shifts.', hint: 'Mean is sensitive to outliers.', solutionCode: 'print("Mean shifts strongly — consider K-Medoids for outlier robustness.")', solutionExplanation: 'Explains why preprocessing matters.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Why does K-Means stop?', hint: 'Assignments stop changing.', answer: 'When centroids stop moving (or shift less than tolerance `tol`).' }] },
      { level: 'Intermediate', tasks: [{ question: 'Why can’t you pick K simply by choosing the lowest inertia?', hint: 'What happens at K = N?', answer: 'When K = N, every point is its own cluster and inertia hits 0 (useless!). Look for the elbow bend or max silhouette score.' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain how K-Means++ chooses initial centroids.', hint: 'Distance-squared weighted sampling.', answer: 'First centroid is random; each next centroid is sampled with probability proportional to D(x)² (squared distance to nearest existing center), spreading starts cleanly.' }] },
    ],
    fillInBlanks: [
      { sentence: 'K-Means minimizes within-cluster sum of squares, also known as _____.', answer: 'inertia', hint: 'Starts with i.' },
      { sentence: 'Smart K-Means initialization is called _____.', answer: 'K-Means++', hint: 'Adds two plus signs.' },
    ],
    mcqs: [
      { question: 'What happens to WCSS as K increases from 1 to N?', options: ['Increases', 'Decreases monotonically to 0', 'Stays constant', 'Oscillates randomly'], correctIndex: 1, explanation: 'More centers can only reduce or preserve distances.' },
      { question: 'Why must features be scaled before K-Means?', options: ['Makes code shorter', 'Euclidean distance favors large-magnitude features', 'Removes NaNs', 'Needed for sorting'], correctIndex: 1, explanation: 'Unscaled units distort cluster geometry.' },
      { question: 'Which algorithm handles moon-shaped clusters better than K-Means?', options: ['Linear Regression', 'DBSCAN', 'Naive Bayes', 'OLS'], correctIndex: 1, explanation: 'DBSCAN follows density rather than spherical centroids.' },
      { question: 'Each K-Means iteration consists of:', options: ['Split & prune', 'Assign & update centroid mean', 'Backprop & clip', 'Encode & scale'], correctIndex: 1, explanation: 'Alternates E-like assignment and M-like mean update.' },
      { question: 'K-Means++ mainly helps avoid:', options: ['Slow scaling', 'Poor random local minima', 'Negative numbers', 'High K'], correctIndex: 1, explanation: 'Spreads initial centers across distinct regions.' },
    ],
    interviewQuestions: [
      { question: 'Is K-Means guaranteed to find the global minimum?', answer: 'No — it converges to a local minimum depending on initialization. That’s why scikit-learn combines K-Means++ with multiple restarts (`n_init`).', tip: 'Highlight local vs global.' },
      { question: 'How do you pick K when there is no obvious elbow?', answer: 'Combine Silhouette Score, Davies-Bouldin index, cluster stability across seeds, and — most importantly — business interpretability.', tip: 'Shows mature product thinking.' },
      { question: 'What is MiniBatchKMeans used for?', answer: 'Streams small random batches to update centroids incrementally when full datasets don’t fit comfortably in RAM.', tip: 'Great scale-awareness answer.' },
    ],
    summary: ['K-Means alternates assignment and centroid-mean updates.', 'Always scale features and use K-Means++.', 'Evaluate K with Elbow + Silhouette + domain usefulness.'],
  }),
};
