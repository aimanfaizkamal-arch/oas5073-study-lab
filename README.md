# OAS5073 Study Lab

A revision lab for UTP OAS5073 Data Analytical Programming: the four past final papers (May 2024, January 2025, September 2025, May 2026) answered and explained, the syllabus topics with self-checks, the lecturer's exercise sheets, a timed practice paper and an exam-day checklist.

Live: https://oas5073-study-lab.vercel.app

## How the answers stay correct

Every answer is a real Python file in `content/py/`, split into notebook cells with `# %%` lines.

```
npm run content      # python scripts/build_content.py
```

runs every file cell by cell with `content/runner.py`, fails on any error, and writes:

- `src/generated/outputs.json`: each cell's code and its real printed output, tables and figures
- `public/out/*.png`: the charts
- `public/notebooks/*.ipynb`: one Jupyter notebook per paper, question numbers as comments

The site shows that verified output. The **Run in browser** button runs the same code with Pyodide (NumPy, pandas, Matplotlib) in a web worker, using the same `runner.py`, so readers can edit and rerun any answer.

Pin the build environment to the Pyodide versions so both match: Python 3.11+, `numpy==2.2.5`, `pandas==2.3.3`, `matplotlib==3.8.4`, `jinja2`.

## Layout

```
content/py/papers     past-paper answers, one file per question
content/py/mock       the practice paper
content/py/topics     worked examples for each topic
content/py/exercises  lecturer exercise answers
src/content           question text, approaches, marking points, traps, topic notes
src/screens           Home, Papers, Question, Topics, Exercises, Practice, Exam day
src/lib               Pyodide worker, routing, progress (localStorage)
```

## Develop

```
npm install
npm run dev
npm run build
```

Design: Hallmark, Console theme (graphite ground, hairline panels, Host Grotesk with Atkinson Hyperlegible Mono for code and figures; amber for you, cool blue for what the code produced). Tokens in `src/styles/tokens.css`.
