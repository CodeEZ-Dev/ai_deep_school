# Contributing to AI & Data Science Academy

Thank you for helping make AI & Data Science education clear, accurate, and free for learners worldwide!

## How to Contribute a Deep Lesson

1. Fork this repository and create a branch (`git switch -c lesson/<module>-<slug>`).
2. Add or expand a bespoke lesson inside `src/data/lessons/` (`pythonCore.ts`, `statsCore.ts`, `mlCore.ts`, `aiCore.ts`) using `defineLesson()` so all 28 teaching template fields remain complete.
3. Verify any Python code locally and ensure `expectedOutput` matches real execution output verbatim.
4. Keep math formulas valid KaTeX and include symbol definitions, worked examples, and common mistakes.
5. Run the verification checks before opening a Pull Request:

```bash
npm run verify:content
npm run typecheck
npm run build
```

## Content Quality Guidelines

- Use simple, friendly English — introduce advanced terms only after building intuition.
- Never invent fake code output. For heavy packages not supported in Pyodide (e.g., TensorFlow, PyTorch, Docker, AWS), set `requiresExternalPackages: true` and provide local VS Code instructions.
- Every MCQ must have exactly 1 unambiguously correct answer and a clear explanation.
