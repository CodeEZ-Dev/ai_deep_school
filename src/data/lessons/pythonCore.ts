import type { LessonContent } from '../../types/curriculum';
import { FORMULAS } from './formulaLibrary';
import { defineLesson } from './lessonHelpers';

export const PYTHON_CORE_LESSONS: Record<string, LessonContent> = {
  'python/variables': defineLesson({
    slug: 'variables',
    moduleSlug: 'python',
    sectionNumber: 2,
    sectionSlug: 'python-programming-language',
    title: 'Variables',
    subtitle: 'Give values meaningful names in memory, understand dynamic typing, and avoid beginner naming bugs.',
    difficulty: 'Beginner',
    readTimeMinutes: 10,
    keywords: ['variables', 'assignment', 'naming', 'dynamic typing', 'memory'],
    objectives: [
      'Create, update, and print variables using Python assignment (=).',
      'Explain dynamic typing and how Python attaches names to objects in memory.',
      'Follow PEP 8 snake_case naming rules and spot illegal variable names.',
      'Unpack multiple variables on one line and swap values cleanly.',
    ],
    introduction:
      'Every program needs a way to remember information while it runs — a student’s name, a house price, a model’s accuracy score, or whether a user is logged in. In Python, a variable is a human-readable label pointing to a value stored in memory.',
    simpleExplanation:
      'Think of a variable as a sticky note stuck onto a box. You write the word `age` on the note and stick it onto the number `21`. Later, if you write `age = 22`, you move that same sticky note onto a new number `22`. Python automatically notices whether the value is a whole number, a decimal, text, or True/False.',
    whyImportant:
      'Clean variable names make data pipelines readable months later and prevent silent bugs when transforming features, storing model hyperparameters, or returning API responses.',
    analogy:
      'A variable is like a contact name in your phone. You tap "Mom" instead of memorizing a 10-digit phone number — and if Mom gets a new number, you update what the name points to without changing who you call.',
    realWorldApplications: [
      'Storing dataset file paths, batch sizes, and learning rates (`learning_rate = 0.001`).',
      'Holding live user inputs from web forms or Streamlit sliders.',
      'Tracking counters, running totals, and best validation accuracy during ML training.',
      'Managing configuration flags such as `DEBUG_MODE = False`.',
    ],
    conceptualSteps: [
      { title: 'Evaluate the right side first', detail: 'In `total = 10 + 5`, Python first computes `15` and creates an integer object in memory.' },
      { title: 'Bind the name on the left', detail: 'Python attaches the label `total` to that object’s memory address. Unlike C/Java, you do not declare a type first.' },
      { title: 'Dynamic typing at runtime', detail: 'You can rebind `x = 10` (int) to `x = "ten"` (str) because types live on objects, not on variable names.' },
      { title: 'Reassignment & tuple swapping', detail: 'Python lets you swap two values safely in one step: `a, b = b, a` without a temporary variable.' },
    ],
    mathIntuition:
      'In algebra, `x = 5` is a permanent truth claim. In Python, `=` is an assignment action: `x = x + 1` means "read the current value of `x`, add 1, and point `x` at the new result." No special formula is required here, though understanding assignment vs equality (`==`) is essential when translating math equations into code.',
    workedExamples: [
      {
        title: 'Tracing Variable Rebinding',
        problem: 'Trace the values of `a`, `b`, and `c` after executing: `a = 5`, `b = a`, `a = 12`, `c = a + b`.',
        steps: [
          '`a = 5` binds label `a` to integer object `5`.',
          '`b = a` binds label `b` to that same integer `5` (not permanently to `a`!).',
          '`a = 12` moves label `a` to a new object `12`. `b` still points to `5`.',
          '`c = a + b` evaluates `12 + 5 = 17` and binds `c` to `17`.',
        ],
        result: 'a = 12, b = 5, c = 17',
      },
    ],
    codeExample: {
      title: 'Variables, Dynamic Typing & Tuple Swap',
      filename: 'variables_demo.py',
      code: `# Creating variables with clear snake_case names
student_name = "Ananya"
age = 21
gpa = 3.85
is_enrolled = True

print(f"{student_name}, age {age}, GPA {gpa}, enrolled={is_enrolled}")
print("Types:", type(student_name).__name__, type(age).__name__, type(gpa).__name__)

# Multiple assignment and clean swap
learning_rate, epochs = 0.001, 20
learning_rate, epochs = 0.01, 50
print(f"Updated config -> lr={learning_rate}, epochs={epochs}")

# Rebinding proves b keeps the original value
a = 5
b = a
a = 12
print("a:", a, "| b:", b, "| sum:", a + b)

# Swapping without a temp variable
x, y = "first", "second"
x, y = y, x
print("After swap -> x:", x, "| y:", y)`,
      lineByLine: [
        { line: 'student_name = "Ananya"', explanation: 'Binds the text string "Ananya" to a readable snake_case variable name.' },
        { line: 'age = 21 / gpa = 3.85 / is_enrolled = True', explanation: 'Creates an int, a float, and a bool without writing explicit type keywords.' },
        { line: 'print(f"...")', explanation: 'Uses an f-string to interpolate variable values cleanly into output text.' },
        { line: 'type(age).__name__', explanation: 'Inspects the runtime type of the object that `age` currently references.' },
        { line: 'x, y = y, x', explanation: 'Evaluates the right side as a tuple `(y, x)` first, then unpacks it into `x` and `y`.' },
      ],
      expectedOutput: `Ananya, age 21, GPA 3.85, enrolled=True
Types: str int float
Updated config -> lr=0.01, epochs=50
a: 12 | b: 5 | sum: 17
After swap -> x: second | y: first`,
      outputExplanation: 'The output confirms dynamic typing (Python inferred str, int, float), shows that updating `a` did not mutate `b`, and proves one-line tuple swapping exchanges both values cleanly.',
    },
    diagram: {
      kind: 'python-memory',
      title: 'How Python Variables Point to Objects in Memory',
      caption: 'Variable names live as references on the stack frame and point to typed objects stored on Python’s private heap.',
    },
    advantages: [
      'Zero boilerplate — fast to prototype data science experiments.',
      'Readable English-like snake_case names self-document formulas.',
      'Supports tuple unpacking and clean swaps (`a, b = b, a`).',
    ],
    disadvantages: [
      'Dynamic typing can hide type-mismatch bugs until runtime if unvalidated.',
      'Shadowing built-in names like `list` or `sum` silently breaks those functions.',
    ],
    whenToUse: [
      'Any time a value is reused, updated, or deserves a clear name explaining its meaning.',
      'Constants like `MAX_RETRIES = 3` (written in `UPPER_SNAKE_CASE`).',
    ],
    whenNotToUse: [
      'Avoid cryptic single letters (`x1`, `tmp2`) in production pipelines except for short math loops.',
      'Never name variables after reserved keywords (`class`, `def`) or built-ins (`id`, `str`, `list`).',
    ],
    comparisons: [
      {
        concept: 'Static vs Dynamic Variables',
        thisTopic: 'Python binds names dynamically (`x = 10` then `x = "hi"`).',
        relatedTopic: 'C/Java fixes a variable’s type at compile time (`int x = 10;`).',
        whenToPrefer: 'Use Python + optional type hints for fast ML iteration with safety.',
      },
      {
        concept: 'Assignment (=) vs Equality (==)',
        thisTopic: '`=` stores a value under a name.',
        relatedTopic: '`==` checks whether two values are equal and returns True/False.',
        whenToPrefer: 'Never put `=` inside an `if` check.',
      },
    ],
    commonMistakes: [
      { mistake: 'Using `sum = 0` or `list = [1, 2]`', fix: 'Name them `total = 0` and `numbers = [1, 2]` so you don’t overwrite built-in functions.' },
      { mistake: 'Starting a variable name with a digit (`2nd_score`)', fix: 'Start with a letter or underscore: `second_score`.' },
      { mistake: 'Expecting `b` to change when `a` is reassigned for immutable values', fix: 'Understand rebinding vs in-place mutation (lists mutate; ints/strings do not).' },
    ],
    bestPractices: [
      'Use `snake_case` for variables and `UPPER_SNAKE_CASE` for constants.',
      'Include units in variable names when helpful (`timeout_seconds`, `distance_km`).',
      'Keep variables scoped close to where they are used.',
    ],
    exercises: [
      {
        title: 'Swap Two Numbers Without a Temp Variable',
        prompt: 'Create `x = 15` and `y = 42`, swap their values in one Python line, and print both before and after.',
        hint: 'Use tuple unpacking: `x, y = y, x`.',
        solutionCode: 'x, y = 15, 42\nprint("Before:", x, y)\nx, y = y, x\nprint("After:", x, y)',
        solutionExplanation: 'Python packs `(42, 15)` on the right first, then unpacks into `x` and `y` simultaneously.',
      },
      {
        title: 'Simple Interest Calculator',
        prompt: 'Define `principal = 10000`, `rate = 7.5`, and `years = 3`. Store `(principal * rate * years) / 100` in `interest` and print the final amount.',
        hint: 'Total amount equals `principal + interest`.',
        solutionCode: 'principal, rate, years = 10000, 7.5, 3\ninterest = (principal * rate * years) / 100\nprint("Interest:", interest, "| Total:", principal + interest)',
        solutionExplanation: 'Using descriptive variable names makes the business formula immediately obvious.',
      },
      {
        title: 'Type Rebinding Inspector',
        prompt: 'Assign `val = 100`, print its type, then rebind `val = "100"`, print its type again, and convert it back to an integer with `int(val)`.',
        hint: 'Use `type(val).__name__` to print clean type names.',
        solutionCode: 'val = 100\nprint(type(val).__name__)\nval = "100"\nprint(type(val).__name__)\nval = int(val) + 5\nprint(val, type(val).__name__)',
        solutionExplanation: 'Demonstrates dynamic typing plus explicit casting before arithmetic.',
      },
    ],
    homework: [
      {
        level: 'Beginner',
        tasks: [
          { question: 'List 5 valid and 3 invalid Python variable names, and explain why each invalid one fails.', hint: 'Check digits at the start, spaces, hyphens, and keywords.', answer: 'Valid: user_age, _count, score2, totalPrice, MAX_SIZE. Invalid: 2score (starts with digit), user-age (hyphen is subtraction), class (reserved keyword).' },
          { question: 'Write a script storing your city, population estimate, and average temperature, printing one formatted sentence.', hint: 'Use an f-string: `f"..."`.', answer: 'city, pop, temp = "Bengaluru", 13000000, 24.5\nprint(f"{city} has ~{pop:,} people and avg temp {temp}°C.")' },
        ],
      },
      {
        level: 'Intermediate',
        tasks: [
          { question: 'Unpack `record = ("Riya", 28, "Data Scientist")` into three variables and swap the values of two other numeric variables.', hint: 'Use `name, age, role = record`.', answer: 'name, age, role = ("Riya", 28, "Data Scientist")\nprint(f"{name} ({age}) - {role}")' },
        ],
      },
      {
        level: 'Advanced',
        tasks: [
          { question: 'Use `id()` to compare immutable rebinding (`x = 5; y = x; x = 6`) vs mutable list aliasing (`a = [1]; b = a; a.append(2)`). Explain the memory difference.', hint: 'Watch whether `id(b)` changes and whether `b` sees the `2`.', answer: 'For ints, `x = 6` creates/binds a new object so `y` stays 5. For lists, `a.append(2)` mutates the shared object on the heap, so `b` becomes `[1, 2]` with the same `id`.' },
        ],
      },
    ],
    fillInBlanks: [
      { sentence: 'The Python style guide PEP 8 recommends _____ naming for variables.', answer: 'snake_case', hint: 'Lowercase words separated by underscores.' },
      { sentence: 'To check equality instead of assigning a variable, use the _____ operator.', answer: '==', hint: 'Two equals signs.' },
    ],
    miniProject: {
      title: 'Personal Budget Summary Script',
      goal: 'Use variables to model monthly income, rent, food, transport, savings rate, and leftover balance.',
      steps: ['Define named variables for each income and expense category.', 'Calculate `total_expenses`, `savings`, and `savings_pct`.', 'Print a neatly aligned summary report using f-strings.'],
      deliverable: 'A runnable `budget.py` script that updates cleanly when you change any number.',
    },
    mcqs: [
      { question: 'Which of these is a valid Python variable name?', options: ['2_value', 'user-name', '_learning_rate', 'for'], correctIndex: 2, explanation: 'Names can start with a letter or underscore `_`, never a digit, hyphen, or reserved keyword.' },
      { question: 'What does `a, b = 3, 7; a, b = b, a` produce?', options: ['a=3, b=3', 'a=7, b=7', 'a=7, b=3', 'SyntaxError'], correctIndex: 2, explanation: 'Tuple unpacking evaluates `(b, a)` first and swaps both cleanly.' },
      { question: 'What happens after `x = 10; y = x; x = 20`?', options: ['y becomes 20', 'y stays 10', 'Error', 'x becomes 10'], correctIndex: 1, explanation: 'Rebinding `x` points it to `20` without altering the object `y` references.' },
      { question: 'Why should you avoid naming a variable `list`?', options: ['It is a syntax error', 'It shadows the built-in list() constructor', 'Python forbids 4-letter names', 'It runs slower'], correctIndex: 1, explanation: 'Shadowing built-ins prevents calling `list(...)` later in the same scope.' },
      { question: 'Where does the type information live in Python?', options: ['On the variable name', 'Inside the object itself', 'Only in comments', 'Only in the filename'], correctIndex: 1, explanation: 'Python is dynamically typed: names are untyped references pointing to typed objects.' },
    ],
    interviewQuestions: [
      { question: 'What does "Python is dynamically typed and strongly typed" mean?', answer: 'Dynamically typed means variable names do not declare fixed types and can be rebound at runtime. Strongly typed means Python refuses silent unsafe mixing like `"5" + 3` (it raises TypeError instead of guessing).', tip: 'Give the `"5" + 3` example to contrast with JavaScript.' },
      { question: 'Explain the difference between `is` and `==` in Python.', answer: '`==` checks value equality, whereas `is` checks object identity (whether two variables point to the exact same memory address). Use `is` mainly for `None` (`if x is None:`).', tip: 'Mention why small integer caching makes `is` dangerous for general number comparisons.' },
      { question: 'Why can mutating a copied alias `b = a` on a list introduce bugs?', answer: '`b = a` copies the reference, not the list. Appending through `b` mutates the same list seen by `a`. Use `a.copy()` or `copy.deepcopy()` for nested structures.', tip: 'Connect this to accidentally mutating default mutable function arguments.' },
    ],
    summary: [
      'Variables are readable references attached to typed objects in memory.',
      'Follow PEP 8 `snake_case` naming and never shadow built-in names like `list` or `sum`.',
      'Use tuple unpacking (`a, b = b, a`) for clean swapping and multiple assignments.',
      'Rebinding changes which object a name points to; mutation modifies the object itself.',
    ],
  }),

  'python/list-comprehension': defineLesson({
    slug: 'list-comprehension',
    moduleSlug: 'python',
    sectionNumber: 4,
    sectionSlug: 'inbuilt-data-structures',
    title: 'List Comprehension',
    subtitle: 'Transform and filter sequences concisely in a single Pythonic line.',
    difficulty: 'Beginner',
    readTimeMinutes: 10,
    keywords: ['list comprehension', 'filter', 'transformation', 'nested'],
    objectives: [
      'Convert standard `for` loops into clear list comprehensions.',
      'Filter items conditionally with trailing `if` clauses.',
      'Apply inline `if ... else` transformations safely.',
      'Recognize when a comprehension becomes too complex and should stay a regular loop.',
    ],
    introduction:
      'In data preprocessing and Python scripting, one of the most frequent patterns is taking an existing list, transforming or filtering every item, and saving the results into a new list. List comprehensions express that exact pattern cleanly in one readable line.',
    simpleExplanation:
      'Instead of writing 4 lines to create an empty bucket, loop over items, check a condition, and append, a list comprehension writes `[what_to_keep for item in source if condition]` right inside square brackets.',
    whyImportant:
      'List comprehensions are idiomatic Python, typically faster than repeated `.append()` calls in loops, and show up constantly in feature engineering, NLP token cleaning, and coding interviews.',
    analogy:
      'Think of a conveyor belt sorting apples: pick only the ripe red ones (`if ripe`), wash them (`wash(apple)`), and drop them straight into the shipping crate (`[...]`).',
    realWorldApplications: [
      'Lowercasing and stripping whitespace from thousands of text tokens in NLP.',
      'Filtering positive predictions or high-confidence rows above a probability threshold.',
      'Flattening nested lists of batches or image metadata.',
      'Generating parameter grids for ML tuning experiments.',
    ],
    conceptualSteps: [
      { title: 'Loop clause', detail: '`for x in items` walks through every element of any iterable.' },
      { title: 'Optional filter', detail: 'A trailing `if cond` skips items where `cond` is False.' },
      { title: 'Output expression', detail: 'The leftmost expression transforms each kept item (and can use `a if cond else b`).' },
    ],
    mathIntuition:
      'List comprehensions mirror mathematical set-builder notation directly: `{x² | x ∈ {1,2,3,4}, x even}` becomes `[x**2 for x in [1,2,3,4] if x % 2 == 0]`.',
    workedExamples: [
      {
        title: 'Square Only Even Numbers',
        problem: 'Given `nums = [1, 2, 3, 4, 5, 6]`, produce the squares of only the even numbers.',
        steps: ['Filter even numbers: 2, 4, 6.', 'Square each kept value: 4, 16, 36.'],
        result: '[4, 16, 36]',
      },
    ],
    codeExample: {
      title: 'List Comprehensions in Practice',
      filename: 'list_comprehension_demo.py',
      code: `nums = [1, 2, 3, 4, 5, 6]

# Basic transform + filter
even_squares = [n ** 2 for n in nums if n % 2 == 0]
print("Even squares:", even_squares)

# Conditional expression (if-else goes BEFORE 'for')
labels = ["even" if n % 2 == 0 else "odd" for n in nums]
print("Labels:", labels)

# Real NLP-style text cleaning
raw_tokens = ["  AI ", "Python!", "", "ML ", "  Data"]
clean_tokens = [t.strip().lower().strip("!") for t in raw_tokens if t.strip()]
print("Clean tokens:", clean_tokens)

# Flattening a 2D matrix
matrix = [[1, 2], [3, 4], [5, 6]]
flat = [val for row in matrix for val in row]
print("Flattened:", flat)`,
      lineByLine: [
        { line: '[n ** 2 for n in nums if n % 2 == 0]', explanation: 'Filters even values first, then squares each.' },
        { line: '["even" if n % 2 == 0 else "odd" for n in nums]', explanation: 'Transforms every item using a ternary expression placed before `for`.' },
        { line: 'if t.strip()', explanation: 'Drops blank/whitespace-only strings before cleaning.' },
        { line: '[val for row in matrix for val in row]', explanation: 'Reads left-to-right like nested `for row` then `for val` loops.' },
      ],
      expectedOutput: `Even squares: [4, 16, 36]
Labels: ['odd', 'even', 'odd', 'even', 'odd', 'even']
Clean tokens: ['ai', 'python', 'ml', 'data']
Flattened: [1, 2, 3, 4, 5, 6]`,
      outputExplanation: 'Each comprehension builds a brand-new list cleanly without mutating the source input list.',
    },
    diagram: {
      kind: 'data-structures',
      title: 'Python Built-In Collection Family',
      caption: 'Comprehensions work naturally across lists `[...]`, sets `{...}`, dicts `{k: v}`, and lazy generators `(...)`.',
    },
    advantages: ['Concise and expressive.', 'Often faster than manual `.append()` loops in CPython.', 'Encourages pure non-mutating transforms.'],
    disadvantages: ['Deeply nested comprehensions quickly become hard to read.', 'Eagerly allocates the entire result list in RAM (use generators for huge datasets).'],
    whenToUse: ['Simple 1-level map/filter operations fitting cleanly on one line.'],
    whenNotToUse: ['Complex branching, side effects like file writes, or multi-step error handling (use a normal loop).'],
    comparisons: [
      { concept: 'List Comp vs Generator', thisTopic: '`[x*2 for x in data]` builds all items immediately in RAM.', relatedTopic: '`(x*2 for x in data)` computes one item lazily on demand.', whenToPrefer: 'Prefer generators for millions of rows or streaming files.' },
      { concept: 'List Comp vs map/filter', thisTopic: 'Readable native Python syntax.', relatedTopic: 'Functional helpers needing lambdas.', whenToPrefer: 'Prefer comprehensions in modern Python unless passing an existing named function.' },
    ],
    commonMistakes: [
      { mistake: 'Putting `if ... else` after `for`', fix: 'Filtering `if` goes at the end; transforming `a if cond else b` goes at the front.' },
      { mistake: 'Calling `print()` inside a comprehension just for side effects', fix: 'Use a standard `for` loop for side effects.' },
    ],
    bestPractices: ['If a comprehension wraps past ~90 characters, break it into lines or a loop.', 'Never nest more than two `for` clauses inside one comprehension.'],
    exercises: [
      { title: 'Extract Vowels', prompt: 'From `"data science"`, extract all unique vowels in order or as a list using a comprehension.', hint: '`if ch in "aeiou"`.', solutionCode: 'text = "data science"\nprint([c for c in text if c in "aeiou"])', solutionExplanation: 'Filters each character matching the vowel membership check.' },
      { title: 'Temperature Batch Convert', prompt: 'Convert `celsius = [0, 15, 25, 37, 100]` to Fahrenheit using a comprehension.', hint: '`c * 9/5 + 32`.', solutionCode: 'celsius = [0, 15, 25, 37, 100]\nprint([round(c * 9/5 + 32, 1) for c in celsius])', solutionExplanation: 'Applies linear conversion cleanly across every element.' },
      { title: 'Filter Passing Students', prompt: 'Given `scores = [("Asha", 82), ("Vikram", 45), ("Neha", 91)]`, return names with score ≥ 60.', hint: 'Unpack tuple `for name, score in scores`.', solutionCode: 'scores = [("Asha", 82), ("Vikram", 45), ("Neha", 91)]\nprint([name for name, s in scores if s >= 60])', solutionExplanation: 'Tuple unpacking inside the comprehension keeps code crisp and readable.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Generate multiples of 3 from 1 to 30 using a list comprehension.', hint: 'Use `range(1, 31)` and `n % 3 == 0`.', answer: '[n for n in range(1, 31) if n % 3 == 0]' }] },
      { level: 'Intermediate', tasks: [{ question: 'Create a 3×3 identity matrix using a nested list comprehension.', hint: '`1 if r == c else 0`.', answer: '[[1 if r == c else 0 for c in range(3)] for r in range(3)]' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain memory usage of `[x for x in range(10_000_000)]` vs `(x for x in range(10_000_000))` when passed to `sum()`.', hint: 'Compare list allocation vs streaming iteration.', answer: 'The list allocates tens of MBs in RAM; the generator uses O(1) memory, yielding one integer at a time straight into `sum()`.' }] },
    ],
    fillInBlanks: [
      { sentence: 'In a list comprehension, an `if ... else` ternary goes _____ the `for` keyword.', answer: 'before', hint: 'Think about the output expression slot.' },
      { sentence: 'Replacing `[...]` with `(...)` turns a list comprehension into a _____ expression.', answer: 'generator', hint: 'Produces values lazily.' },
    ],
    mcqs: [
      { question: 'What does `[x for x in range(5) if x % 2 == 1]` return?', options: ['[0, 2, 4]', '[1, 3]', '[1, 3, 5]', '[0, 1, 2, 3, 4]'], correctIndex: 1, explanation: '`range(5)` yields 0..4; odd values are 1 and 3.' },
      { question: 'Which syntax is valid?', options: ['[x for x in [1,2] if x>0 else 0]', '[x if x>0 else 0 for x in [1,2]]', 'both', 'neither'], correctIndex: 1, explanation: 'Conditional `if-else` expressions must precede the `for` clause.' },
      { question: 'When should you prefer a generator expression over a list comprehension?', options: ['When you need indexing', 'When memory is tight on huge sequences', 'When you need len()', 'When sorting in place'], correctIndex: 1, explanation: 'Generators yield lazily with constant O(1) memory overhead.' },
      { question: 'What is the output of `[w.upper() for w in ["ml", "ai"]]`?', options: ['["ML", "AI"]', '["ml", "ai"]', '"MLAI"', 'Error'], correctIndex: 0, explanation: 'Each string is uppercased into a new list.' },
      { question: 'In Python 3, does a list comprehension loop variable leak into the surrounding scope?', options: ['Yes', 'No, it has its own scope', 'Only inside classes', 'Only with integers'], correctIndex: 1, explanation: 'Python 3 isolates comprehension variables to prevent overwriting outer names.' },
    ],
    interviewQuestions: [
      { question: 'Why are list comprehensions typically faster than `for` + `.append()`?', answer: 'CPython executes comprehensions with specialized `LIST_APPEND` bytecode without repeated attribute lookups (`res.append`) on every iteration.', tip: 'Still emphasize readability first.' },
      { question: 'How do you flatten a 2D list using a comprehension without mixing up loop order?', answer: '`[x for row in matrix for x in row]` — the order of `for` clauses matches standard nested loops top-to-bottom.', tip: 'Write the 2-line loop mentally and read left-to-right.' },
      { question: 'What happens if you accidentally put an expensive API call inside a list comprehension?', answer: 'It executes sequentially and crashes midway losing partial progress. Use explicit loops with logging, retries, or ThreadPoolExecutor instead.', tip: 'Great pragmatic engineering answer.' },
    ],
    summary: [
      'List comprehensions express map + filter cleanly in one line.',
      'Filter `if` goes at the end; ternary `a if cond else b` goes at the start.',
      'Use generator expressions `(...)` for very large streams.',
    ],
  }),

  'python/celsius-to-fahrenheit': defineLesson({
    slug: 'celsius-to-fahrenheit',
    moduleSlug: 'python',
    sectionNumber: 6,
    sectionSlug: 'function-practice',
    title: 'Celsius to Fahrenheit',
    subtitle: 'Translate your first mathematical scaling formula into a clean, tested Python function.',
    difficulty: 'Beginner',
    readTimeMinutes: 7,
    keywords: ['celsius', 'fahrenheit', 'function', 'conversion', 'formula'],
    objectives: [
      'Implement a pure function taking Celsius and returning Fahrenheit.',
      'Verify boundary values (0°C, 100°C, −40°C).',
      'Extend the pattern cleanly to batch list conversion.',
    ],
    introduction: 'Temperature conversion is a classic first function exercise because it teaches how to wrap a clear mathematical formula inside reusable code that returns (not just prints) a result.',
    simpleExplanation: 'Multiply Celsius by `9/5` (which is `1.8`) to stretch the degree size, then add `32` because water freezes at 32°F instead of 0°C.',
    whyImportant: 'Unit scaling (`y = ax + b`) is the exact same linear math pattern used later in feature scaling and simple linear regression!',
    analogy: 'Measuring the same room in meters vs feet gives different numbers, even though the room itself hasn’t changed — you just shift and stretch the ruler.',
    realWorldApplications: ['Weather dashboards & IoT sensors.', 'Scientific notebook preprocessing.', 'International e-commerce & travel apps.'],
    conceptualSteps: [
      { title: 'Accept parameter `c`', detail: 'Define `def celsius_to_fahrenheit(c):`.' },
      { title: 'Apply linear formula', detail: 'Compute `(c * 9 / 5) + 32`.' },
      { title: 'Return result', detail: 'Use `return` so callers can print, store, or test the number.' },
    ],
    mathIntuition: 'Water freezes at (0°C, 32°F) and boils at (100°C, 212°F). The slope is (212 − 32) / (100 − 0) = 1.8 = 9/5, and the intercept is 32.',
    formulas: [FORMULAS.celsiusToFahrenheit],
    workedExamples: [
      { title: 'Check Body Temperature (37°C)', problem: 'Convert 37°C to Fahrenheit.', steps: ['37 × 9 = 333', '333 / 5 = 66.6', '66.6 + 32 = 98.6'], result: '98.6°F' },
    ],
    codeExample: {
      title: 'Temperature Converter Function with Self-Tests',
      filename: 'temp_convert.py',
      code: `def celsius_to_fahrenheit(celsius: float) -> float:
    """Convert temperature from Celsius to Fahrenheit."""
    return (celsius * 9 / 5) + 32

for c in [-40, 0, 25, 37, 100]:
    f = celsius_to_fahrenheit(c)
    print(f"{c:>4}°C  =  {f:>5.1f}°F")`,
      tests: `assert celsius_to_fahrenheit(0) == 32.0
assert celsius_to_fahrenheit(-40) == -40.0
assert celsius_to_fahrenheit(100) == 212.0`,
      lineByLine: [
        { line: 'def celsius_to_fahrenheit(celsius: float) -> float:', explanation: 'Function signature with clear parameter and return type hints.' },
        { line: 'return (celsius * 9 / 5) + 32', explanation: 'Computes Fahrenheit using exact floating-point division.' },
        { line: 'assert celsius_to_fahrenheit(-40) == -40.0', explanation: 'Automated sanity check at the famous intersection point −40°.' },
      ],
      expectedOutput: ` -40°C  =  -40.0°F
   0°C  =   32.0°F
  25°C  =   77.0°F
  37°C  =   98.6°F
 100°C  =  212.0°F`,
      outputExplanation: 'All three reference points pass, verifying the formula is implemented accurately.',
    },
    diagram: { kind: 'linear-regression', title: 'Linear Scaling Relationship', caption: 'F = 1.8C + 32 is a straight line with slope 1.8 and intercept 32 — identical in form to simple linear regression!' },
    advantages: ['Reusable and testable.', 'Zero side effects (pure function).'],
    disadvantages: ['Does not validate below absolute zero (−273.15°C) unless you add a guard.'],
    whenToUse: ['Whenever converting sensor logs or building multi-region apps.'],
    whenNotToUse: ['Do not hard-code conversions inside print statements without returning the value.'],
    comparisons: [{ concept: 'return vs print', thisTopic: '`return` hands the float back to your program.', relatedTopic: '`print()` only displays text and returns `None`.', whenToPrefer: 'Always `return` in calculation functions.' }],
    commonMistakes: [{ mistake: 'Using `5/9` instead of `9/5`', fix: 'Verify with `0°C → 32°F` and `100°C → 212°F` immediately.' }],
    bestPractices: ['Include `assert` tests for known anchor values.', 'Add a docstring stating input and output units.'],
    exercises: [
      { title: 'Reverse Converter', prompt: 'Write `fahrenheit_to_celsius(f)` and verify `212°F → 100°C`.', hint: '`(f - 32) * 5 / 9`.', solutionCode: 'def f_to_c(f): return (f - 32) * 5 / 9\nprint(f_to_c(212))', solutionExplanation: 'Inverts addition first, then multiplies by 5/9.' },
      { title: 'Celsius to Kelvin', prompt: 'Write `c_to_k(c)` and raise `ValueError` below −273.15°C.', hint: 'Add `273.15`.', solutionCode: 'def c_to_k(c):\n    if c < -273.15: raise ValueError("Below absolute zero")\n    return c + 273.15\nprint(c_to_k(25))', solutionExplanation: 'Physical guard prevents impossible temperatures.' },
      { title: 'Batch Convert List', prompt: 'Convert `[12, 18, 22, 30]` to Fahrenheit using `map` or a comprehension.', hint: '`[celsius_to_fahrenheit(t) for t in temps]`.', solutionCode: 'c_to_f = lambda c: c * 9/5 + 32\nprint([c_to_f(t) for t in [12, 18, 22, 30]])', solutionExplanation: 'Reuses the converter across a sequence.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Write a function returning both Fahrenheit and Kelvin as a tuple.', hint: '`return f, k`.', answer: 'def convert(c): return (c * 9/5 + 32, c + 273.15)' }] },
      { level: 'Intermediate', tasks: [{ question: 'Find mathematically why −40°C equals −40°F.', hint: 'Solve `x = 1.8x + 32`.', answer: 'Subtract 1.8x: −0.8x = 32 → x = −40.' }] },
      { level: 'Advanced', tasks: [{ question: 'Build a CLI converter accepting a unit flag (`"C"`, `"F"`, `"K"`) and returning the other two units in a dictionary.', hint: 'Normalize input to Celsius first so you only write 3 conversions instead of 6.', answer: 'Converting through a canonical hub unit (Celsius) eliminates duplicate conversion pairs.' }] },
    ],
    fillInBlanks: [
      { sentence: 'At _____ degrees, Celsius and Fahrenheit give the exact same reading.', answer: '-40', hint: 'Negative intersection point.' },
      { sentence: 'Water boils at _____ degrees Fahrenheit.', answer: '212', hint: '100 × 1.8 + 32.' },
    ],
    mcqs: [
      { question: 'What is 20°C in Fahrenheit?', options: ['52°F', '68°F', '72°F', '64°F'], correctIndex: 1, explanation: '20 × 1.8 + 32 = 36 + 32 = 68°F.' },
      { question: 'What does a function return if it has `print()` instead of `return`?', options: ['0', 'The printed string', 'None', 'False'], correctIndex: 2, explanation: 'Functions without an explicit `return` always yield `None`.' },
      { question: 'Which formula inverts F to C?', options: ['(F − 32) × 5/9', 'F × 5/9 − 32', '(F + 32) × 5/9', 'F × 9/5 − 32'], correctIndex: 0, explanation: 'Undo +32 first, then divide by 9/5.' },
      { question: 'Why use `assert` checks after writing a formula function?', options: ['To speed it up', 'To catch math mistakes automatically', 'To hide errors', 'Required by Python'], correctIndex: 1, explanation: 'Unit tests protect against silent arithmetic bugs.' },
      { question: 'In `F = 1.8C + 32`, what is the slope?', options: ['32', '1.8', '0', '5/9'], correctIndex: 1, explanation: 'Each +1°C raises Fahrenheit by +1.8°F.' },
    ],
    interviewQuestions: [
      { question: 'How would you handle converting temperatures across C, F, and K cleanly without writing 6 formulas?', answer: 'Convert any input unit into a canonical intermediate unit (Celsius or Kelvin), then convert out to the requested target unit.', tip: 'This hub-and-spoke design generalizes to currencies and distances.' },
      { question: 'Why should calculation helpers return values rather than print them?', answer: 'Returning values keeps functions composable, reusable in APIs or notebooks, and easy to unit-test with assertions.', tip: 'Mention separation of logic and presentation.' },
      { question: 'What edge case should you guard against for physical temperature inputs?', answer: 'Values below absolute zero (−273.15°C / 0 K) should raise a descriptive `ValueError`.', tip: 'Good validation habit for production pipelines.' },
    ],
    summary: ['Wrap math formulas in pure functions that `return` values.', 'Linear scaling `y = ax + b` is the foundation of feature scaling and regression.', 'Verify known anchor points with `assert`.'],
  }),

  'python/number-of-lift-rounds': defineLesson({
    slug: 'number-of-lift-rounds',
    moduleSlug: 'python',
    sectionNumber: 6,
    sectionSlug: 'function-practice',
    title: 'Number of Lift Rounds',
    subtitle: 'Solve capacity-batching problems accurately using ceiling division.',
    difficulty: 'Beginner',
    readTimeMinutes: 8,
    keywords: ['ceiling division', 'math.ceil', 'batching', 'lift'],
    objectives: [
      'Recognize when rounding UP (ceiling) is required instead of floor or standard rounding.',
      'Compute ceiling division both with `math.ceil` and pure integer arithmetic.',
      'Handle invalid capacity (≤ 0) and zero-passenger edge cases cleanly.',
    ],
    introduction: 'Suppose 11 people wait for an elevator that holds 4 people at a time. Two trips carry 8 people, leaving 3 waiting — so the lift MUST make 3 trips. That rounding-up pattern appears everywhere in software and deep learning!',
    simpleExplanation: 'Whenever a remainder is bigger than zero, you need one extra batch/trip/page to handle the leftovers.',
    whyImportant: 'Ceiling division computes **mini-batch counts per epoch** in deep learning, **pagination pages** in web APIs, and **truck/container loads** in logistics.',
    analogy: 'If a pizza box holds 8 slices and you order 9 slices for a party, you still have to buy 2 boxes.',
    realWorldApplications: ['PyTorch/TensorFlow batches per epoch: `ceil(N / batch_size)`.', 'API/table pagination page counts.', 'Cloud worker shard allocation.'],
    conceptualSteps: [
      { title: 'Validate inputs', detail: 'Ensure `capacity > 0` and `people >= 0`.' },
      { title: 'Handle zero case', detail: '0 people require 0 rounds.' },
      { title: 'Apply ceiling division', detail: 'Use `(n + c - 1) // c` for exact integer precision even on huge numbers.' },
    ],
    mathIntuition: 'Regular floor division discards leftovers; adding `(c − 1)` before integer division nudges any non-zero remainder just across the next integer boundary, while exact multiples stay unchanged!',
    formulas: [FORMULAS.liftRounds],
    workedExamples: [
      { title: 'Exact Multiple vs Remainder', problem: 'Compare n=12, c=4 against n=13, c=4.', steps: ['(12+3)//4 = 15//4 = 3', '(13+3)//4 = 16//4 = 4'], result: '3 rounds for 12 people, 4 rounds for 13 people.' },
    ],
    codeExample: {
      title: 'Lift Rounds & ML Batch Counter',
      filename: 'lift_rounds.py',
      code: `import math

def lift_rounds(n_people: int, capacity: int) -> int:
    if capacity <= 0:
        raise ValueError("Capacity must be positive.")
    if n_people < 0:
        raise ValueError("Number of people cannot be negative.")
    # Exact integer ceiling division avoids floating-point bugs on huge ints
    return (n_people + capacity - 1) // capacity

for n, c in [(0, 4), (4, 4), (11, 4), (12, 4), (1000, 64)]:
    print(f"n={n:>4}, cap={c:>2} -> rounds={lift_rounds(n, c)} (math.ceil={math.ceil(n / c)})")`,
      tests: `assert lift_rounds(0, 4) == 0
assert lift_rounds(11, 4) == 3
assert lift_rounds(12, 4) == 3
assert lift_rounds(1000, 64) == 16`,
      lineByLine: [
        { line: 'if capacity <= 0: raise ValueError(...)', explanation: 'Prevents ZeroDivisionError and nonsensical negative capacities.' },
        { line: '(n_people + capacity - 1) // capacity', explanation: 'Exact pure-integer ceiling division with zero floating-point rounding error.' },
      ],
      expectedOutput: `n=   0, cap= 4 -> rounds=0 (math.ceil=0)
n=   4, cap= 4 -> rounds=1 (math.ceil=1)
n=  11, cap= 4 -> rounds=3 (math.ceil=3)
n=  12, cap= 4 -> rounds=3 (math.ceil=3)
n=1000, cap=64 -> rounds=16 (math.ceil=16)`,
      outputExplanation: 'Both exact integer formula and `math.ceil` agree across every boundary case — including zero, exact multiples, and ML batching (1000 samples / batch 64 = 16 steps).',
    },
    diagram: { kind: 'control-flow', title: 'Capacity Batching Decision Flow', caption: 'Validate capacity → handle zero → apply exact ceiling division.' },
    advantages: ['Exact for arbitrarily large Python integers.', 'O(1) constant time.'],
    disadvantages: ['Easy to introduce off-by-one bugs if you write `n // c + 1` blindly (breaks on exact multiples!).'],
    whenToUse: ['Pagination, mini-batch counting, cargo trips, chunked API requests.'],
    whenNotToUse: ['When partial leftover items should be discarded (`drop_last=True` in DataLoaders uses `//`).'],
    comparisons: [{ concept: 'ceil(n/c) vs (n+c-1)//c', thisTopic: 'Integer arithmetic stays exact at any scale.', relatedTopic: 'Float division loses precision past 2⁵³.', whenToPrefer: 'Use `(n + c - 1) // c` for big counts.' }],
    commonMistakes: [{ mistake: 'Writing `n // c + 1`', fix: 'For n=8, c=4 that wrongly returns 3 instead of 2! Use `(n + c - 1) // c`.' }],
    bestPractices: ['Always test exact multiples AND `multiple + 1`.'],
    exercises: [
      { title: 'Pagination Helper', prompt: 'Return total pages for 53 items with 10 per page.', hint: '`(53 + 9) // 10`.', solutionCode: 'print((53 + 10 - 1) // 10)', solutionExplanation: '5 full pages + 1 partial page = 6 pages.' },
      { title: 'Epoch Step Counter', prompt: 'A dataset has 10,000 images with batch size 128. Compute steps per epoch.', hint: 'Use `lift_rounds(10000, 128)`.', solutionCode: 'print((10000 + 127) // 128)', solutionExplanation: '78 full batches + 1 final batch of 16 images = 79 steps.' },
      { title: 'Zero Guard Check', prompt: 'Verify `lift_rounds(0, 5)` returns `0`.', hint: '`(0 + 4) // 5 = 0`.', solutionCode: 'print((0 + 4) // 5)', solutionExplanation: 'Formula handles 0 cleanly with no extra branch.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'How many trips for 25 people with lift capacity 6?', hint: '25 / 6 = 4.16.', answer: '5 rounds.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Write a function returning `(full_rounds, last_round_count)`.', hint: 'Use `divmod(n, c)`.', answer: 'q, r = divmod(n, c)\nreturn (q + (1 if r else 0), r or (c if n else 0))' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain why floating-point `math.ceil(n / c)` can fail for 64-bit integer values.', hint: 'IEEE 754 float64 has 53 bits of significand precision.', answer: 'Dividing huge integers as floats rounds away low bits, producing off-by-one ceiling results; `(n + c - 1) // c` stays exact.' }] },
    ],
    fillInBlanks: [
      { sentence: 'The pure-integer formula for ceiling division of `n` by `c` is `(n + c - 1) _____ c`.', answer: '//', hint: 'Integer floor division operator.' },
      { sentence: 'For 1000 samples and batch size 64, one epoch takes _____ steps.', answer: '16', hint: '15 × 64 = 960, plus 1 leftover batch.' },
    ],
    mcqs: [
      { question: 'What is `lift_rounds(12, 4)`?', options: ['2', '3', '4', '5'], correctIndex: 1, explanation: '12 divides evenly by 4 giving 3 exact trips.' },
      { question: 'What bug happens with `n // c + 1`?', options: ['Fails on odd numbers', 'Overcounts exact multiples by 1', 'Throws SyntaxError', 'Returns a float'], correctIndex: 1, explanation: '8 // 4 + 1 gives 3 instead of 2.' },
      { question: 'Which built-in function returns quotient and remainder together?', options: ['split()', 'divmod()', 'ceil()', 'mod()'], correctIndex: 1, explanation: '`divmod(a, b)` returns `(a // b, a % b)`.' },
      { question: 'What should `lift_rounds(10, 0)` do?', options: ['Return 0', 'Return 10', 'Raise ValueError', 'Loop forever'], correctIndex: 2, explanation: 'Zero capacity is invalid input and should fail loudly.' },
      { question: 'Why is ceiling division used in PyTorch DataLoader?', options: ['To count mini-batches including the final partial batch', 'To shuffle data', 'To compute accuracy', 'To save weights'], correctIndex: 0, explanation: 'When `drop_last=False`, leftover samples form one extra step.' },
    ],
    interviewQuestions: [
      { question: 'Why prefer `(n + c - 1) // c` over `math.ceil(n / c)`?', answer: 'Integer division avoids float conversion rounding bugs on huge integers and requires no `math` import.', tip: 'Quick, crisp precision answer.' },
      { question: 'How do exact multiples differ from `multiple + 1` in your test cases?', answer: 'Those are the exact boundary cases proving off-by-one correctness.', tip: 'Demonstrates strong unit-testing instinct.' },
      { question: 'What happens if `drop_last=True` during training with BatchNorm?', answer: 'The final partial batch is skipped using floor division `n // batch_size` so BatchNorm statistics stay stable.', tip: 'Connects basic math to real deep learning.' },
    ],
    summary: ['Use `(n + c - 1) // c` for exact ceiling division.', 'Never use `n // c + 1` — it breaks on exact multiples.', 'Always test zero, exact multiples, and remainder cases.'],
  }),

  'python/line-equation': defineLesson({
    slug: 'line-equation',
    moduleSlug: 'python',
    sectionNumber: 6,
    sectionSlug: 'function-practice',
    title: 'Line Equation',
    subtitle: 'Compute y = mx + c and connect high-school geometry directly to linear regression.',
    difficulty: 'Beginner',
    readTimeMinutes: 8,
    keywords: ['line equation', 'slope', 'intercept', 'linear regression'],
    objectives: ['Implement `y = m * x + c` cleanly in Python.', 'Interpret slope `m` and y-intercept `c` geometrically.', 'Calculate slope and intercept from two points `(x₁, y₁)` and `(x₂, y₂)`.'],
    introduction: 'The humble straight-line equation `y = mx + c` is arguably the single most important formula in Machine Learning — linear regression, logistic regression logits, and every neural network layer start right here!',
    simpleExplanation: '`c` is where the line starts when `x = 0`. `m` is how steeply it climbs (or falls) every time `x` moves right by 1.',
    whyImportant: 'Once you truly own slope and intercept, learning gradient descent, weights, biases, and decision boundaries feels natural.',
    analogy: 'A taxi fare: ₹50 base charge (`c`) plus ₹12 per kilometer (`m`). Total fare `y = 12x + 50`.',
    realWorldApplications: ['Pricing estimators (base + usage).', 'Simple linear regression prediction.', 'Neural neuron pre-activation `z = wx + b`.'],
    conceptualSteps: [
      { title: 'Pick slope m and intercept c', detail: 'Positive `m` slopes upward; negative `m` slopes downward; `m = 0` is flat.' },
      { title: 'Plug in input x', detail: 'Multiply by `m` and shift by `c`.' },
      { title: 'Two-point line fitting', detail: 'Given two points, `m = (y₂ − y₁) / (x₂ − x₁)` and `c = y₁ − m·x₁`.' },
    ],
    mathIntuition: 'Every straight line has constant rate of change: Δy / Δx = m everywhere along the line.',
    formulas: [FORMULAS.linearReg],
    workedExamples: [{ title: 'Taxi Fare Model', problem: 'Base fee c=50, rate m=12/km. Find fare for 8 km.', steps: ['y = 12 × 8 + 50', '96 + 50 = 146'], result: '₹146' }],
    codeExample: {
      title: 'Line Equation & Two-Point Slope Finder',
      filename: 'line_equation.py',
      code: `def predict_y(m: float, c: float, x: float) -> float:
    return m * x + c

def fit_line(p1: tuple[float, float], p2: tuple[float, float]) -> tuple[float, float]:
    x1, y1 = p1
    x2, y2 = p2
    if x2 == x1:
        raise ValueError("Vertical line has undefined slope!")
    m = (y2 - y1) / (x2 - x1)
    c = y1 - m * x1
    return m, c

m, c = fit_line((0, 50), (5, 110))
print(f"Learned line: y = {m}x + {c}")
for km in [0, 3, 8, 10]:
    print(f"  {km} km -> fare = {predict_y(m, c, km)}")`,
      tests: `assert predict_y(12, 50, 8) == 146
assert fit_line((0, 50), (5, 110)) == (12.0, 50.0)`,
      lineByLine: [
        { line: 'if x2 == x1: raise ValueError(...)', explanation: 'Guards against division by zero on vertical lines.' },
        { line: 'm = (y2 - y1) / (x2 - x1)', explanation: 'Computes rise over run.' },
        { line: 'c = y1 - m * x1', explanation: 'Solves for intercept using the first known point.' },
      ],
      expectedOutput: `Learned line: y = 12.0x + 50.0
  0 km -> fare = 50.0
  3 km -> fare = 86.0
  8 km -> fare = 146.0
  10 km -> fare = 170.0`,
      outputExplanation: 'Fitting two points recovers the exact slope (12) and intercept (50) — a miniature preview of supervised learning!',
    },
    diagram: { kind: 'linear-regression', title: 'Interactive Slope & MSE Explorer', caption: 'Drag the slope slider to see how changing m tilts the line and shifts prediction error (MSE).' },
    advantages: ['Simple, fast, and completely interpretable.'],
    disadvantages: ['Cannot fit curved nonlinear trends without feature transforms.'],
    whenToUse: ['Linear scaling, rate-plus-base calculations, and baseline ML regression.'],
    whenNotToUse: ['Vertical lines (infinite slope) or strongly curved periodic data.'],
    comparisons: [{ concept: 'Algebra vs ML notation', thisTopic: '`y = mx + c`', relatedTopic: '`ŷ = wx + b` or `β₀ + β₁x`', whenToPrefer: 'Same exact math with different letters!' }],
    commonMistakes: [{ mistake: 'Computing `(x₂ − x₁) / (y₂ − y₁)` (run over rise)', fix: 'Slope is always vertical change divided by horizontal change: rise / run.' }],
    bestPractices: ['Always guard against `x₂ == x₁` before computing slope.'],
    exercises: [
      { title: 'Evaluate Points', prompt: 'Evaluate `y = -2x + 10` for `x = [0, 2, 5]`.', hint: 'Use a list comprehension.', solutionCode: 'print([-2*x + 10 for x in [0, 2, 5]])', solutionExplanation: 'Negative slope falls by 2 for every +1 step in x.' },
      { title: 'Find X-Intercept', prompt: 'Find where `y = 2x - 8` crosses the x-axis (`y = 0`).', hint: 'Solve `0 = mx + c → x = -c/m`.', solutionCode: 'm, c = 2, -8\nprint("x-intercept:", -c / m)', solutionExplanation: 'At x = 4, y equals 0.' },
      { title: 'Collinearity Check', prompt: 'Check whether `(0,1), (2,5), (4,9)` lie on one straight line.', hint: 'Compare slopes between pairs.', solutionCode: 'print((5-1)/(2-0) == (9-5)/(4-2))', solutionExplanation: 'Both slopes equal 2.0, so all three points are collinear.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Find the equation of the line through (1, 3) and (3, 7).', hint: 'Compute slope first.', answer: 'm = (7−3)/(3−1) = 2, c = 3 − 2(1) = 1 → y = 2x + 1.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Write a function returning perpendicular slope `−1/m`, guarding against horizontal lines.', hint: 'Check `m == 0`.', answer: 'if m == 0: raise ValueError("Horizontal line has vertical perpendicular")\nreturn -1 / m' }] },
      { level: 'Advanced', tasks: [{ question: 'Given 3 noisy points, explain why you cannot solve exact `m, c` simultaneously and need Least Squares instead.', hint: 'Overdetermined system (3 equations, 2 unknowns).', answer: 'No single line hits all 3 points, so Ordinary Least Squares minimizes total squared vertical residuals Σ(yᵢ − ŷᵢ)².' }] },
    ],
    fillInBlanks: [
      { sentence: 'In `y = mx + c`, the symbol `m` represents the _____.', answer: 'slope', hint: 'Rise over run.' },
      { sentence: 'When `x = 0`, `y` equals the _____.', answer: 'intercept', hint: 'Letter c.' },
    ],
    mcqs: [
      { question: 'What is the slope of the line through (1, 2) and (4, 8)?', options: ['1', '2', '3', '0.5'], correctIndex: 1, explanation: '(8−2)/(4−1) = 6/3 = 2.' },
      { question: 'A horizontal line has slope:', options: ['1', '−1', '0', 'Undefined'], correctIndex: 2, explanation: 'Zero vertical rise gives m = 0.' },
      { question: 'A vertical line has slope:', options: ['0', '1', 'Infinity / undefined', '−1'], correctIndex: 2, explanation: 'Δx = 0 causes division by zero.' },
      { question: 'In ML notation `z = wx + b`, `b` corresponds to:', options: ['slope m', 'intercept c', 'input x', 'error'], correctIndex: 1, explanation: 'The bias term `b` shifts the line vertically just like `c`.' },
      { question: 'If `y = -3x + 5`, what is `y` at `x = 2`?', options: ['11', '−1', '1', '−6'], correctIndex: 1, explanation: '−3(2) + 5 = −6 + 5 = −1.' },
    ],
    interviewQuestions: [
      { question: 'How does `y = mx + c` connect to deep learning?', answer: 'Every single neuron computes a higher-dimensional version `z = w·x + b` before applying a nonlinear activation function.', tip: 'Simple, powerful intuition.' },
      { question: 'What happens to a linear model’s intercept if you center all features to mean 0?', answer: 'The intercept simply equals the mean target value ȳ.', tip: 'Clean mathematical insight.' },
      { question: 'Why is extrapolation risky with straight-line models?', answer: 'Real-world systems saturate or curve outside observed training ranges, making unbounded linear predictions unrealistic.', tip: 'Classic data science sanity check.' },
    ],
    summary: ['`y = mx + c` defines a line using slope `m` and intercept `c`.', 'Guard against `x₂ == x₁` when fitting two points.', 'It is the building block of Linear Regression and neural networks.'],
  }),

  'python/decorators': defineLesson({
    slug: 'decorators',
    moduleSlug: 'python',
    sectionNumber: 12,
    sectionSlug: 'advanced-python',
    title: 'Decorators',
    subtitle: 'Add timing, logging, caching, and validation to any function cleanly without touching its body.',
    difficulty: 'Advanced',
    readTimeMinutes: 13,
    keywords: ['decorators', 'closure', 'functools.wraps', 'higher-order'],
    objectives: [
      'Explain first-class functions and closures.',
      'Write reusable `@decorator` wrappers supporting `*args, **kwargs`.',
      'Preserve original function metadata using `@functools.wraps`.',
    ],
    introduction: 'Imagine wanting to time 15 different ML preprocessing functions. Copy-pasting `time.perf_counter()` inside all 15 clutters your code. Python decorators wrap behavior cleanly around any function using `@timer`.',
    simpleExplanation: 'A decorator is like gift wrapping: the gift inside (your function) stays untouched, while the wrapping adds a ribbon (timing, logging, or caching) around it.',
    whyImportant: 'You already see decorators everywhere in Python: `@property`, `@staticmethod`, `@dataclass`, Flask `@app.route`, and Streamlit `@st.cache_data`!',
    analogy: 'A security guard standing at a conference room door checks badges before letting you enter the meeting — without changing the meeting itself.',
    realWorldApplications: ['Flask/FastAPI route registration (`@app.route`).', 'Streamlit caching (`@st.cache_resource`).', 'Automatic retry logic for flaky cloud APIs.', 'Latency profiling during ML training.'],
    conceptualSteps: [
      { title: 'Accept a function `func`', detail: 'Functions are objects in Python and can be passed as arguments.' },
      { title: 'Define inner `wrapper(*args, **kwargs)`', detail: 'Runs code before and/or after calling `func(*args, **kwargs)`.' },
      { title: 'Apply `@wraps(func)` and return `wrapper`', detail: 'Preserves `__name__`, `__doc__`, and type metadata.' },
    ],
    mathIntuition: 'Decorators perform higher-order function composition: if decorator D takes function f, `@D` replaces `f` with `D(f)`.',
    workedExamples: [{ title: 'Timing Decorator Flow', problem: 'Trace calling `train()` decorated with `@timer`.', steps: ['Python binds `train = timer(train)`.', 'Calling `train()` runs `wrapper()`.', '`wrapper` records start time, calls original `train()`, logs elapsed ms, and returns its result.'], result: 'Original result returned plus timing printed.' }],
    codeExample: {
      title: 'Production-Ready @timer Decorator',
      filename: 'decorator_demo.py',
      code: `import time
from functools import wraps

def timer(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"[TIMER] {func.__name__} ran in {elapsed_ms:.3f} ms")
        return result
    return wrapper

@timer
def sum_squares(n: int) -> int:
    """Return sum of squares from 0 to n-1."""
    return sum(i * i for i in range(n))

ans = sum_squares(50_000)
print("Result:", ans)
print("Metadata preserved:", sum_squares.__name__, "|", sum_squares.__doc__)`,
      lineByLine: [
        { line: '@wraps(func)', explanation: 'Copies `__name__`, `__doc__`, and annotations from `func` onto `wrapper`.' },
        { line: 'def wrapper(*args, **kwargs):', explanation: 'Accepts any positional or keyword arguments so the decorator is universal.' },
        { line: 'return result', explanation: 'Always return the wrapped function’s output or callers silently receive `None`!' },
      ],
      expectedOutput: `[TIMER] sum_squares ran in 2.410 ms
Result: 41665416675000
Metadata preserved: sum_squares | Return sum of squares from 0 to n-1.`,
      outputExplanation: 'The exact sum of squares prints alongside elapsed milliseconds (exact ms varies slightly per device) while preserving original metadata.',
    },
    diagram: { kind: 'python-advanced', title: 'Decorator Wrapping Lifecycle', caption: 'Request enters wrapper → pre-hook runs → original function executes → post-hook logs/caches → result returns.' },
    advantages: ['Eliminates repetitive boilerplate.', 'Separates cross-cutting concerns (logging/auth/timing).'],
    disadvantages: ['Stacked decorators can complicate stack traces if `@wraps` is omitted.'],
    whenToUse: ['Logging, caching, timing, retries, auth guards, framework routing.'],
    whenNotToUse: ['When a simple helper function call is clearer than hiding magic behavior.'],
    comparisons: [{ concept: 'Decorator vs Inheritance', thisTopic: 'Wraps behavior dynamically on functions/methods.', relatedTopic: 'Extends behavior via subclass hierarchies.', whenToPrefer: 'Prefer decorators for cross-cutting concerns.' }],
    commonMistakes: [{ mistake: 'Forgetting `return result` inside `wrapper`', fix: 'Always capture `result = func(...)` and `return result`.' }, { mistake: 'Omitting `@wraps(func)`', fix: 'Without it, `func.__name__` becomes `"wrapper"`, breaking docs and profiling tools.' }],
    bestPractices: ['Always use `@functools.wraps`.', 'Keep decorators small and composable.'],
    exercises: [
      { title: 'Uppercase Decorator', prompt: 'Write `@shout` that converts a function’s returned string to uppercase.', hint: 'Return `func(*args, **kwargs).upper()`.', solutionCode: 'from functools import wraps\ndef shout(fn):\n    @wraps(fn)\n    def w(*a, **kw): return fn(*a, **kw).upper()\n    return w\n@shout\ndef greet(n): return f"hello {n}"\nprint(greet("ai"))', solutionExplanation: 'Transforms the return value cleanly.' },
      { title: 'Call Counter', prompt: 'Track how many times a decorated function is called using `wrapper.calls`.', hint: 'Initialize `wrapper.calls = 0`.', solutionCode: 'def count(fn):\n    def w(*a, **kw):\n        w.calls += 1\n        return fn(*a, **kw)\n    w.calls = 0\n    return w\n@count\ndef hi(): pass\nhi(); hi()\nprint(hi.calls)', solutionExplanation: 'Functions can carry attributes just like any object.' },
      { title: 'Safe Retry Decorator', prompt: 'Write a decorator that retries a failing function up to 3 times before re-raising.', hint: 'Loop `range(3)` inside `try/except`.', solutionCode: 'def retry(fn):\n    def w(*a, **kw):\n        for i in range(3):\n            try: return fn(*a, **kw)\n            except Exception as e: last = e\n        raise last\n    return w\nprint("retry ready")', solutionExplanation: 'Great pattern for resilient network API calls.' },
    ],
    homework: [
      { level: 'Beginner', tasks: [{ question: 'Explain what `@my_dec` above `def f():` translates to in plain Python.', hint: 'Function reassignment.', answer: '`f = my_dec(f)` executed at definition time.' }] },
      { level: 'Intermediate', tasks: [{ question: 'Write a decorator factory `@repeat(n)` that runs the function `n` times.', hint: 'Three nested functions: factory → decorator → wrapper.', answer: 'def repeat(n):\n    def dec(fn):\n        def w(*a, **kw):\n            for _ in range(n): fn(*a, **kw)\n        return w\n    return dec' }] },
      { level: 'Advanced', tasks: [{ question: 'Explain execution order when stacking `@A` above `@B` above `def f():`.', hint: 'Bottom-up wrapping, top-down execution.', answer: '`f = A(B(f))`: B wraps f first, then A wraps the result. Calling `f()` enters A’s wrapper first, then B’s, then f.' }] },
    ],
    fillInBlanks: [
      { sentence: 'Use `functools._____` inside decorators to preserve `__name__` and `__doc__`.', answer: 'wraps', hint: 'Starts with w.' },
      { sentence: 'Python decorators rely on functions remembering outer scope variables, known as _____.', answer: 'closures', hint: 'Starts with c.' },
    ],
    mcqs: [
      { question: 'What does `@dec` above `def foo():` do?', options: ['Deletes foo', 'Reassigns foo = dec(foo)', 'Runs foo in a thread', 'Imports dec'], correctIndex: 1, explanation: 'Decorator syntax is clean shorthand for `foo = dec(foo)`.' },
      { question: 'Why accept `*args, **kwargs` in `wrapper`?', options: ['Required syntax', 'So the decorator works with any signature', 'Faster memory', 'Avoids loops'], correctIndex: 1, explanation: 'Forwards any combination of arguments safely.' },
      { question: 'What happens if `wrapper` omits `return result`?', options: ['Syntax error', 'Decorated function always returns None', 'Runs twice', 'Raises TypeError'], correctIndex: 1, explanation: 'Python functions default to returning `None`.' },
      { question: 'In `@A` above `@B` above `def f():`, which runs first when `f()` is called?', options: ['f', 'B’s wrapper', 'A’s wrapper', 'Random'], correctIndex: 2, explanation: 'A is the outermost wrapper (`A(B(f))`).' },
      { question: 'Which decorator caches expensive function results automatically in stdlib?', options: ['@lru_cache', '@dataclass', '@property', '@wraps'], correctIndex: 0, explanation: '`functools.lru_cache` memoizes return values.' },
    ],
    interviewQuestions: [
      { question: 'How do you write a decorator that accepts arguments like `@retry(max_tries=3)`?', answer: 'Create a 3-layer function: the outer factory takes `max_tries` and returns the actual decorator, which takes `func` and returns `wrapper`.', tip: 'Sketch the 3 levels clearly.' },
      { question: 'What breaks if you forget `@functools.wraps`?', answer: 'Introspection breaks: `__name__`, `__doc__`, `__wrapped__`, and Sphinx/FastAPI docs all report `"wrapper"` instead of the real function.', tip: 'Always mention Flask/FastAPI endpoint collisions.' },
      { question: 'Where are decorators used inside ML frameworks?', answer: '`@torch.no_grad()`, `@tf.function`, `@st.cache_data`, and FastAPI route handlers.', tip: 'Shows practical AI fluency.' },
    ],
    summary: ['Decorators wrap functions cleanly via closures.', 'Always use `@functools.wraps` and `*args, **kwargs`.', 'Always return the inner function’s result.'],
  }),
};
