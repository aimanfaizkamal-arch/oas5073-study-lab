export const courseFacts: [string, string][] = [
  ['Course', 'OAS5073 Data Analytical Programming, Universiti Teknologi PETRONAS'],
  ['Final examination', '50% of the course, December 2026'],
  ['To sit the final', 'More than 40% in coursework'],
  ['Coursework', '50%: quiz 10%, test 10%, group project with video presentation 30%'],
  ['Format, every sitting so far', 'Online open book, 4 hours, 4 questions of 25 marks, answer all'],
  ['Software', 'Anaconda: Jupyter Notebook with NumPy, pandas and Matplotlib'],
];

export const outcomes = [
  'Develop programs using current data analytical programming, control structures and data structures.',
  'Solve basic data science and visualisation problems using data analytical programming.',
  'Implement data analytical programs to solve real world problems.',
];

export const submissionHistory: [string, string][] = [
  ['May 2024', 'One PDF'],
  ['Jan 2025', 'One ZIP: answers in PDF plus Python code files'],
  ['Sep 2025', 'One PDF'],
  ['May 2026', 'One ZIP: one PDF plus one Jupyter notebook, question numbers as comments'],
];

export const examDay: { heading: string; items: string[] }[] = [
  {
    heading: 'Before the paper opens',
    items: [
      'Open Jupyter from Anaconda and run `import numpy, pandas, matplotlib` once, so a broken install shows up early.',
      'Make one notebook named with your Examination ID and the course code.',
      'Keep the past-paper notebooks from this lab open in another tab: the exam is open book.',
    ],
  },
  {
    heading: 'While you answer',
    items: [
      'One cell per part, the question number as a comment on its first line (May 2026 required this).',
      'Seed every random call so your printed output matches what the marker reruns.',
      'Rebuild earlier data at the top of a later question (Q3 uses Q1, Q4 uses Q3), so each answer runs on its own.',
      'Print with labels. "Mean: 3.00" earns presentation marks that a bare 3.0 does not.',
      'Write the written parts (Big Data, explanations) as sentences in the PDF, not only as code comments.',
      'Restart the kernel and run all cells before you export. Fix anything that only worked because of an old cell.',
    ],
  },
  {
    heading: 'Submitting',
    items: [
      'Read the cover page for the format: one PDF, or one ZIP with a PDF plus the notebook or code files.',
      'Export the PDF from the notebook (File, Save and Export, or print to PDF) and open it once to check it is readable.',
      'Name the file "ExaminationID_OAS5073". Only one submission is accepted, and late or unreadable work is not.',
      'Write your own code. The paper prohibits copying from internet sources.',
    ],
  },
];

export const docs: [string, string][] = [
  ['NumPy random.randint', 'https://numpy.org/doc/stable/reference/random/generated/numpy.random.randint.html'],
  ['NumPy std and ddof', 'https://numpy.org/doc/stable/reference/generated/numpy.std.html'],
  ['pandas indexing with loc and iloc', 'https://pandas.pydata.org/docs/user_guide/indexing.html'],
  ['pandas Styler', 'https://pandas.pydata.org/docs/user_guide/style.html'],
  ['pandas read_csv', 'https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html'],
  ['Matplotlib bar charts', 'https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.bar.html'],
  ['Python statistics module', 'https://docs.python.org/3/library/statistics.html'],
  ['PlantUML activity diagrams', 'https://plantuml.com/activity-diagram-beta'],
];
