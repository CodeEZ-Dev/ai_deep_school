import type { LessonContent } from '../../types/curriculum';
import { defineLesson } from './lessonHelpers';

export const MATH_BRIDGE_CORE_LESSONS: Record<string, LessonContent> = {
  'statistics/vectors-dot-product': defineLesson({
    slug: 'vectors-dot-product',
    moduleSlug: 'statistics',
    sectionNumber: 27,
    sectionSlug: 'math-foundations-bridge',
    title: 'Vectors & Dot Product',
    subtitle: 'Understand the single operation powering Linear Regression, Cosine Similarity, Neural Nets & Attention.',
    difficulty: 'Beginner',
    readTimeMinutes: 9,
    keywords: ['vector', 'dot product', 'linear algebra', 'similarity'],
    objectives: ['Represent data points and weights as Python vectors.', 'Compute dot products by hand and verify in Python.', 'Connect dot product directly to cosine similarity and ML predictions.'],
    introduction: 'Every time an AI model predicts a house price, scores an email, or compares two sentence embeddings, it runs ONE elementary operation: the **dot product** of two lists of numbers (vectors).',
    simpleExplanation: 'Take two same-length lists of numbers. Multiply matching positions together, then add the results into ONE single number!',
    whyImportant: 'Master dot products once and Linear Regression, PCA, Logistic Regression, Neural Layers, and Transformer `Q·Kᵀ` immediately stop looking scary.',
    analogy: 'Grocery checkout: quantities `[2, 3, 1]` dot-producted with prices `[50, 20, 100]` equals `2×50 + 3×20 + 1×100 = 260`!',
    realWorldApplications: ['Scoring house features against learned weights.', 'Measuring semantic similarity between embeddings.', 'Computing Attention scores between tokens.'],
    conceptualSteps: [
      { title: 'Represent features as a vector x', detail: '`x = [area_sqft, bedrooms, age]`.' },
      { title: 'Represent weights as a vector w', detail: '`w = [0.2, 50, -3]`.' },
      { title: 'Multiply matching pairs & sum', detail: '`w · x = Σ wᵢxᵢ` yields one prediction score!' },
    ],
    mathIntuition: 'Geometrically, `a · b = ‖a‖‖b‖cos(θ)`. Positive = pointing similar ways; zero = perpendicular (unrelated); negative = opposite!',
    formulas: [{
      title: 'Vector Dot Product',
      latex: 'a \\cdot b = \\sum_{i=1}^{n} a_i b_i = a_1 b_1 + a_2 b_2 + \\dots + a_n b_n',
      purpose: 'Combines two equal-length vectors into one scalar similarity or weighted sum.',
      variables: [{ symbol: 'a, b', meaning: 'Vectors of equal length n' }, { symbol: 'aᵢ, bᵢ', meaning: 'The i-th component of each vector' }],
      workedExample: '[2, 3, 4] · [1, 0, 5] = 2(1) + 3(0) + 4(5) = 22',
      pythonSnippet: 'a, b = [2, 3, 4], [1, 0, 5]\ndot = sum(x * y for x, y in zip(a, b))\nprint("Dot product:", dot)',
      expectedResult: 'Dot product: 22',
      commonMistakes: ['Attempting dot product on vectors of different lengths.'],
    }],
    workedExamples: [{ title: 'House Price Weighted Score', problem: 'Compute dot product of `x = [1200, 3]` and `w = [0.2, 50]`.', steps: ['1200 × 0.2 = 240', '3 × 50 = 150', 'Sum = 390 ($390k!)'], result: 'Predicted base price = 390.' }],
    codeExample: {
      title: 'Dot Product & Similarity Check',
      filename: 'dot_product.py',
      code: `def dot_product(a: list[float], b: list[float]) -> float:
    assert len(a) == len(b), "Vectors must have equal length!"
    return sum(x * y for x, y in zip(a, b))

print("Similar  :", dot_product([1, 2, 3], [2, 4, 6]))
print("Unrelated:", dot_product([1, 0], [0, 1]))
print("Opposite :", dot_product([1, 2], [-1, -2]))`,
      tests: `assert dot_product([2, 3, 4], [1, 0, 5]) == 22
assert dot_product([1, 0], [0, 1]) == 0
assert dot_product([1, 2], [-1, -2]) == -5`,
      lineByLine: [{ line: 'sum(x * y for x, y in zip(a, b))', explanation: 'Exact definition of dot product in one readable Python line!' }],
      expectedOutput: `Similar  : 28
Unrelated: 0
Opposite : -5
✓ 3/3 checks passed`,
      outputExplanation: 'Sign immediately reveals alignment: positive (aligned), zero (orthogonal), negative (opposite).',
    },
    diagram: { kind: 'correlation-scatter', title: 'Geometric Alignment of Vectors', caption: 'Points trending together share positive dot product; perpendicular vectors give exactly 0.' },
    advantages: ['Blazing fast on GPUs and CPUs via vectorized BLAS kernels.'],
    disadvantages: ['Unnormalized dot product grows with vector length — divide by magnitudes for cosine similarity!'],
    whenToUse: ['Linear models, neural layers, embeddings, recommendation scoring, attention.'],
    whenNotToUse: ['When vector magnitudes differ wildly without normalizing first.'],
    comparisons: [{ concept: 'Dot Product vs Cosine Similarity', thisTopic: 'Sensitive to both angle AND vector length.', relatedTopic: 'Normalized to [−1, 1]; pure angle similarity.', whenToPrefer: 'Cosine similarity for comparing short vs long text embeddings.' }],
    commonMistakes: [{ mistake: 'Forgetting `len(a) == len(b)` check (`zip` silently truncates in Python!)', fix: 'Always assert equal lengths or use `zip(..., strict=True)`.' }],
    bestPractices: ['Normalize vectors to unit length when comparing pure semantic direction.'],
    exercises: [
      { title: 'Grocery Bill', prompt: 'Compute `[2, 3, 1] · [50, 20, 100]` using `dot_product`.', hint: 'Should return 260.', solutionExplanation: '100 + 60 + 100 = 260.' },
      { title: 'Orthogonal Check', prompt: 'Find a 2D vector whose dot product with `[3, 4]` is `0`.', hint: 'Swap and flip one sign.', solutionExplanation: '`[-4, 3]` gives −12 + 12 = 0!' },
      { title: 'Spot Truncation', prompt: 'Use `zip(a, b, strict=True)` to guard mismatched shapes loudly.', hint: 'Python 3.10+ feature.', solutionExplanation: 'Prevents silent wrong scores.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Compute `[1, 4] · [3, -1]` by hand.', hint: '3 + (−4).', answer: '−1.' }] },
      { level: 'Intermediate', tasks: [{ question: 'What does `a · b = 0` mean geometrically?', hint: '90° angle.', answer: 'The two vectors are perpendicular (orthogonal).' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain how dot product connects to Transformer `Q·Kᵀ`.', hint: 'Query vs Key alignment.', answer: 'Every token’s Query dot-products against every Key to score how strongly it should attend to that token!' }] },
    ],
    fillInBlanks: [
      { sentence: 'Two non-zero vectors with a dot product of 0 are _____.', answer: 'orthogonal', hint: 'Perpendicular (starts with o).' },
      { sentence: 'Python’s `zip(a, b)` pairs matching items across vectors.', answer: 'zip', hint: '3 letters.' },
    ],
    mcqs: [
      { question: 'Compute `[2, 1] · [3, 4]`:', options: ['10', '9', '7', '24'], correctIndex: 0, explanation: '2×3 + 1×4 = 10.' },
      { question: 'Dot product of two orthogonal vectors equals:', options: ['1', '0', '-1', 'Infinity'], correctIndex: 1, explanation: 'cos(90°) = 0.' },
      { question: 'Which ML operation is NOT directly built on dot products?', options: ['Linear Regression prediction', 'Cosine Similarity', 'Attention Q·Kᵀ', 'Renaming a CSV file'], correctIndex: 3, explanation: 'Dot products power almost all numerical ML.' },
      { question: 'Why normalize vectors for Cosine Similarity?', options: ['Removes length bias so comparison measures pure direction', 'Saves disk', 'Avoids floats', 'Changes labels'], correctIndex: 0, explanation: 'Unit norm restricts scores to [−1, 1].' },
      { question: 'What subtle bug does plain `zip(a, b)` hide?', options: ['Silently truncates if lengths differ', 'Sorts vectors', 'Converts ints to str', 'Deletes list'], correctIndex: 0, explanation: 'Use `strict=True` or assert equal lengths.' },
    ],
    interviewQuestions: [
      { question: 'Why do LLMs normalize embeddings or divide Q·Kᵀ by √dₖ?', answer: 'Raw dot products grow in scale with dimension `dₖ`, distorting Softmax or favoring longer docs. Dividing by norms or √dₖ stabilizes gradients and fair comparison.', tip: 'Connects algebra straight to Transformers!' },
      { question: 'Dot product vs element-wise (Hadamard) product?', answer: 'Dot product sums the products into a single scalar; Hadamard product keeps the same vector/matrix shape.', tip: 'Clean quick distinction.' },
      { question: 'What does a negative cosine similarity mean?', answer: 'Vectors point in opposite directions (e.g., opposing sentiment/preferences).', tip: 'Exact geometric intuition.' },
    ],
    summary: ['Dot product = multiply matching positions, then sum.', 'Positive = aligned, 0 = orthogonal, negative = opposite.', 'Core engine of Linear ML, Neural Nets, Embeddings & Attention.'],
  }),

  'statistics/derivatives-slope': defineLesson({
    slug: 'derivatives-slope',
    moduleSlug: 'statistics',
    sectionNumber: 27,
    sectionSlug: 'math-foundations-bridge',
    title: 'Derivatives & Slope Intuition',
    subtitle: 'Understand "which way lowers error?" in 5 minutes — zero terrifying calculus proofs.',
    difficulty: 'Beginner',
    readTimeMinutes: 9,
    keywords: ['derivative', 'slope', 'calculus', 'gradient descent'],
    objectives: ['Explain derivative as instantaneous slope / rate of change.', 'Compute numerical derivatives in Python with a tiny nudge `h`.', 'See why ML only cares about the SIGN and SIZE of the slope.'],
    introduction: 'Training an AI model literally asks one question millions of times: *"If I nudge this weight slightly higher, does error go UP or DOWN?"* **That exact answer is the derivative!**',
    simpleExplanation: 'Stand on a hill (`y = x²`). If the ground slopes **upward** to your right (positive derivative), step **left** to go lower! If it slopes **downward** (negative derivative), step **right**!',
    whyImportant: 'Unlocks Gradient Descent, Learning Rates, Adam, and Backpropagation without ever memorizing giant calculus tables.',
    analogy: 'Odometer vs Speedometer: position is `f(x)`, while the derivative `f′(x)` is your car’s speedometer right this instant.',
    realWorldApplications: ['Lowering MSE loss in Linear Regression.', 'Finding optimal weights in Neural Networks.', 'Detecting flat plateaus (vanishing gradients!).'],
    conceptualSteps: [
      { title: 'Nudge input by tiny h', detail: 'Evaluate `f(x + h) − f(x)`.' },
      { title: 'Divide by nudge size h', detail: '`slope ≈ (f(x + h) − f(x)) / h`.' },
      { title: 'Step opposite the slope', detail: 'New weight = `w − lr * slope` → walks straight into the valley minimum!' },
    ],
    mathIntuition: 'For `f(x) = x²`, the exact derivative is `2x`: negative on the left, zero right at the bottom (`x=0`), positive on the right.',
    formulas: [{
      title: 'Numerical Derivative Definition',
      latex: "f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}",
      purpose: 'Measures instantaneous rate of change of output f(x) per tiny nudge in x.',
      variables: [{ symbol: "f'(x)", meaning: 'Slope at point x' }, { symbol: 'h', meaning: 'Tiny step size (e.g. 1e-5)' }],
      workedExample: 'For f(x)=x² at x=3: exact f′(3) = 2(3) = 6.0',
      pythonSnippet: 'f = lambda x: x ** 2\nh = 1e-5\nprint("Approx slope at x=3:", round((f(3 + h) - f(3)) / h, 4))',
      expectedResult: 'Approx slope at x=3: 6.0',
      commonMistakes: ['Picking h too big (inaccurate) or too tiny like 1e-20 (floating-point zero!).'],
    }],
    workedExamples: [{ title: 'Which Direction Lowers `f(w) = w²`?', problem: 'Currently at `w = -3`.', steps: ['Slope `f′(-3) = 2(-3) = -6` (negative!).', 'Update with `lr = 0.1`: `w = -3 - 0.1*(-6) = -2.4`.'], result: 'Error dropped from `9.0` down to `5.76`!' }],
    codeExample: {
      title: 'Numerical Derivative & One Gradient Step',
      filename: 'derivative_intuition.py',
      code: `def derivative(f, x: float, h: float = 1e-5) -> float:
    return (f(x + h) - f(x - h)) / (2 * h)

loss = lambda w: (w - 4) ** 2  # true minimum at w = 4

w = 0.0
for step in range(5):
    g = derivative(loss, w)
    w = w - 0.25 * g
    print(f"Step {step + 1}: w={w:.3f} | slope={g:.3f} | loss={loss(w):.3f}")`,
      tests: `assert abs(derivative(lambda x: x**2, 3.0) - 6.0) < 1e-4
assert abs(w - 4.0) < 0.2`,
      lineByLine: [{ line: '(f(x + h) - f(x - h)) / (2 * h)', explanation: 'Central difference gives super-accurate numerical slopes!' }, { line: 'w = w - 0.25 * g', explanation: 'Gradient descent step — always subtract the slope!' }],
      expectedOutput: `Step 1: w=2.000 | slope=-8.000 | loss=4.000
Step 2: w=3.000 | slope=-4.000 | loss=1.000
Step 3: w=3.500 | slope=-2.000 | loss=0.250
Step 4: w=3.750 | slope=-1.000 | loss=0.062
Step 5: w=3.875 | slope=-0.500 | loss=0.016
✓ 2/2 checks passed`,
      outputExplanation: 'In just 5 tiny nudges opposite the slope, `w` walks smoothly toward exact optimum `4.0`!',
    },
    diagram: { kind: 'gradient-descent', title: 'Walking Downhill Using Derivative Slope', caption: 'Subtracting a fraction of the slope drives loss smoothly toward the global minimum where slope = 0.' },
    advantages: ['Makes gradient descent and backpropagation immediately intuitive.'],
    disadvantages: ['Finite differences are slow for millions of weights — DL uses automatic differentiation (Autograd)!'],
    whenToUse: ['Checking analytical gradients (gradient checking) and building calculus intuition.'],
    whenNotToUse: ['Never train a 7B LLM using finite differences (use PyTorch autograd!).'],
    comparisons: [{ concept: 'Finite Diff vs Autograd', thisTopic: 'Estimates slope by nudging each weight separately.', relatedTopic: 'Exact symbolic chain rule computed in one backward pass.', whenToPrefer: 'Autograd for training; finite diff for quick verification & intuition.' }],
    commonMistakes: [{ mistake: 'Adding the slope (`w + lr * g`) instead of subtracting it!', fix: 'Adding climbs *uphill* (gradient ascent) and explodes loss!' }],
    bestPractices: ['Remember: **derivative = slope**, **zero slope = flat bottom (or peak/saddle)**!'],
    exercises: [
      { title: 'Check Flat Bottom', prompt: 'Print `derivative(loss, 4.0)` — confirm it is `0.0`.', hint: 'Minimum of `(w-4)²`.', solutionExplanation: 'Slope hits zero right at the optimum.' },
      { title: 'Overshoot Experiment', prompt: 'Change learning rate `0.25` to `1.1` and watch loss bounce & explode!', hint: 'Classic too-high learning rate bug.', solutionExplanation: 'Explains why tuning LR matters in real ML.' },
      { title: 'Test Cubic Function', prompt: 'Try `derivative(lambda x: x**3, 2.0)`. Expected: `3*2² = 12`.', hint: 'Power rule!', solutionExplanation: 'Matches `12.0` accurately.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'If slope at `w` is negative, should you increase or decrease `w` to reduce loss?', hint: 'Subtract a negative!', answer: 'Increase `w` (`w - lr * (-g)` moves right).' }] },
      { level: 'Intermediate', tasks: [{ question: 'What happens if learning rate is too huge?', hint: 'Overshoot the valley.', answer: 'Steps jump higher up the opposite wall and diverge to infinity.' }] },
      { level: 'Advanced', tasks: [{ question: 'Why is `f′(w) = 0` not guaranteed to be the global minimum?', hint: 'Peaks and saddles.', answer: 'Zero slope can also be a local minimum, maximum, or saddle point in high dimensions.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Gradient descent updates weights by _____ a fraction of the derivative.', answer: 'subtracting', hint: 'Opposite of adding.' },
      { sentence: 'At the bottom of a smooth U-shaped curve, the slope equals _____.', answer: '0', hint: 'Completely flat.' },
    ],
    mcqs: [
      { question: 'What does a derivative measure?', options: ['Total area', 'Instantaneous slope / rate of change', 'Dataset size', 'Class count'], correctIndex: 1, explanation: 'How fast output responds to a tiny input nudge.' },
      { question: 'If loss slope is `+5.0`, to lower loss you should:', options: ['Decrease w', 'Increase w', 'Freeze w', 'Square w'], correctIndex: 0, explanation: 'Step opposite the positive uphill slope.' },
      { question: 'Why does deep learning use Autograd instead of finite differences?', options: ['1 forward+backward pass gets ALL millions of slopes simultaneously', 'Looks prettier', 'Only works on CPU', 'No math'], correctIndex: 0, explanation: 'Finite differences would need millions of forward passes per step!' },
      { question: 'Exact derivative of `f(x) = x²` at `x = -2`:', options: ['-4', '4', '0', '2'], correctIndex: 0, explanation: 'f′(x) = 2x → 2(-2) = -4.' },
      { question: 'What happens when the learning rate is far too large?', options: ['Converges in 1 step', 'Overshoots and loss explodes', 'Zero slope', 'Turns linear'], correctIndex: 1, explanation: 'Bouncing out of the valley.' },
    ],
    interviewQuestions: [
      { question: 'Explain derivatives to someone who hates math in 1 sentence.', answer: 'It tells you which way and how steeply error changes when you wiggle a single knob slightly — guiding the model downhill.', tip: 'Memorable and crystal clear!' },
      { question: 'Why use central difference `(f(x+h)-f(x-h))/(2h)` over forward difference?', answer: 'Cancels the first-order truncation error term, giving O(h²) accuracy instead of O(h).', tip: 'Nice numerical computing bonus!' },
      { question: 'What does vanishing gradient mean geometrically?', answer: 'The hill becomes almost completely flat (`slope ≈ 0`), so weight updates crawl to a halt.', tip: 'Connects directly to sigmoid saturation & ReLU.' },
    ],
    summary: ['Derivative = instantaneous slope of error.', 'Step opposite the slope (`w = w - lr * g`) to descend.', 'Zero slope means flat minimum, peak, or saddle point.'],
  }),
};
