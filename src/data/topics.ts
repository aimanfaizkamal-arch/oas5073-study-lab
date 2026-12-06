import type { TopicLesson } from '../types';

export const TOPIC_LESSONS: TopicLesson[] = [
  {
    id: 'big-data',
    order: 1,
    title: 'Big Data Foundations and the 5 Vs',
    shortTitle: 'Big Data 5 Vs',
    summary: 'Core definition of Big Data, the five characterizing Vs, and cloud engineering architectures tested in written exam prompts.',
    plainWords: 'Traditional single-server databases break down when data grows too large, arrives too fast, or mixes tables with JSON logs and video. Big Data combines distributed storage, streaming ingestion, and validation pipelines so cloud teams turn raw feeds into decisions.',
    keyConcepts: [
      { term: 'Volume', syntax: 'TB to PB scale', detail: 'Data exceeds one machine disk and memory, requiring horizontal cloud storage (S3, GCS, HDFS).' },
      { term: 'Velocity', syntax: 'ms streaming', detail: 'High-speed event streams ingested and scored continuously via Kafka and Spark Structured Streaming.' },
      { term: 'Variety', syntax: 'SQL, JSON, media', detail: 'Structured tables, semi-structured event payloads, and unstructured text, audio, or video.' },
      { term: 'Veracity', syntax: 'Quality & schema', detail: 'Handling missing fields, duplicates, and sensor noise before analytics or machine learning.' },
      { term: 'Value', syntax: 'Measurable ROI', detail: 'Turning raw data into business outcomes: fraud detection, predictive maintenance, lower churn.' },
    ],
    workedExampleTitle: 'Exam answer structure for a 10-mark Big Data question',
    workedExampleCode: `# Structure your 10-mark written answer in three clear blocks:
# 1. Definition (2 marks): Scale, speed, and heterogeneity beyond single-node RDBMS.
# 2. Five Vs (5 marks): Volume, Velocity, Variety, Veracity, Value (1 concise paragraph each).
# 3. Two technical cloud examples (3 marks):
#    - Example A: IoT sensor stream (Kafka + Spark Streaming -> S3 Parquet -> anomaly alert)
#    - Example B: E-commerce lakehouse (Delta Lake combining SQL orders + clickstream JSON -> real-time fraud scoring)`,
    workedExampleOutput: `Scoring checklist:
  [2/2] Clear definition contrasting with traditional RDBMS
  [5/5] All five Vs defined accurately
  [3/3] Two named technical cloud architectures tied back to the Vs`,
    comparisons: [
      {
        title: 'Generic vs Technical Real-Life Examples',
        wrongCode: `"Netflix and Instagram have a lot of users and photos."`,
        wrongNote: 'Too vague for a senior data analyst prompt; lacks technical architecture or cloud tools.',
        rightCode: `"Apache Kafka ingests IoT sensor packets into Spark Structured Streaming to filter corrupt readings (Veracity) and trigger sub-second alerts (Velocity)."`,
        rightNote: 'Names concrete ingestion/processing components and links directly to the Vs.',
      },
    ],
    checks: [
      {
        id: 'bd-1',
        question: 'Which of the 5 Vs addresses sensor drift, missing values, and duplicate transaction records before modeling?',
        options: ['Velocity', 'Variety', 'Veracity', 'Volume'],
        correctIndex: 2,
        explanation: 'Veracity measures the trustworthiness, accuracy, and cleanliness of incoming data.',
      },
      {
        id: 'bd-2',
        question: 'Combining SQL order tables, clickstream JSON logs, and customer support call audio illustrates which V?',
        options: ['Volume', 'Variety', 'Value', 'Velocity'],
        correctIndex: 1,
        explanation: 'Variety refers to structured, semi-structured, and unstructured formats existing together.',
      },
      {
        id: 'bd-3',
        question: 'Why does a cloud team add Apache Kafka in front of a batch data warehouse?',
        options: [
          'To address Velocity by buffering and processing real-time event streams',
          'To replace Python float conversion',
          'To force all files into CSV format',
          'To reduce storage size to under 1 MB',
        ],
        correctIndex: 0,
        explanation: 'Kafka handles high-velocity streaming data ingestion before downstream analytics or storage.',
      },
    ],
  },
  {
    id: 'pipelines-tuples',
    order: 2,
    title: 'Python Ingestion Pipelines, Lists, and Tuples',
    shortTitle: 'Strings, Lists & Tuples',
    summary: 'Parsing delimited raw text into immutable tuples inside mutable lists, unpacking records, and dictionary aggregation.',
    plainWords: 'A tuple locks one transaction record so downstream code cannot accidentally overwrite a customer ID or amount. A list holds the collection of tuples so you can append new rows or loop across every transaction.',
    keyConcepts: [
      { term: 'String splitting', syntax: 'raw.split(",")', detail: 'Breaks a single text payload into record strings; split again on "-" for individual fields.' },
      { term: 'Cleaning & case', syntax: 's.strip().upper()', detail: 'Removes stray spaces and normalizes names to ALL CAPS ("MOHD", "ABDUL").' },
      { term: 'Immutable tuple', syntax: '(cid, name, float(amt))', detail: 'Protects each processed record from accidental mutation downstream.' },
      { term: 'Tuple unpacking', syntax: 'for pid, name, price, qty, dt in sales_data:', detail: 'Reads fields by descriptive name instead of error-prone numeric indexes.' },
      { term: 'Dictionary accumulation', syntax: 'rev[name] = rev.get(name, 0.0) + price * qty', detail: 'Safely sums revenue or quantity across repeated products or dates.' },
    ],
    workedExampleTitle: 'Parsing raw text and summing expenditure',
    workedExampleCode: `raw = "101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67"
records = []

for seg in raw.split(","):
    cid, name, amt = seg.split("-")
    records.append((cid.strip(), name.strip().upper(), float(amt.strip())))

total = 0.0
for _, _, spent in records:
    total += spent

print(records)
print(f"Total: {total:.2f}")`,
    workedExampleOutput: `[('101', 'MOHD', 450.5), ('102', 'ABDUL', 1200.0), ('103', 'LEE', 89.99), ('104', 'BABU', 665.67)]
Total: 2406.16`,
    comparisons: [
      {
        title: 'Uppercase vs Capitalize on Customer Names',
        wrongCode: `customer_name = parts[1].capitalize()  # Produces 'Mohd'`,
        wrongNote: 'Only uppercases the first letter; fails May 2026 Q1(a) expected output ("MOHD").',
        rightCode: `customer_name = parts[1].strip().upper()  # Produces 'MOHD'`,
        rightNote: 'Produces exact uppercase names while trimming stray whitespace.',
      },
      {
        title: 'Single-Pass Max vs Aggregated Retail Totals',
        wrongCode: `best = max(sales_data, key=lambda x: x[3])`,
        wrongNote: 'Fails if the same product appears in two separate transaction tuples.',
        rightCode: `qty[name] = qty.get(name, 0) + q\nbest = max(qty, key=qty.get)`,
        rightNote: 'Aggregates total quantity sold per product before finding the maximum.',
      },
    ],
    checks: [
      {
        id: 'pt-1',
        question: 'In May 2026 Q1(a), why is each individual customer record stored inside a tuple rather than a list?',
        options: [
          'Tuples are immutable, protecting record fields from accidental modification downstream',
          'Tuples can store floats while lists cannot',
          'Tuples automatically sort customer names alphabetically',
          'Python cannot loop over a list of lists',
        ],
        correctIndex: 0,
        explanation: 'Tuples enforce immutability per record, while the outer list remains mutable for appending records.',
      },
      {
        id: 'pt-2',
        question: 'What does "101-mohd-450.50".split("-")[1].upper() evaluate to?',
        options: ['"Mohd"', '"MOHD"', '"101"', '"450.50"'],
        correctIndex: 1,
        explanation: 'Index 1 is "mohd", and .upper() converts every character to uppercase ("MOHD").',
      },
      {
        id: 'pt-3',
        question: 'In FIGURE Q4 (Laptop 1200x50, Smartphone 800x120, Headphones 100x300, Tablet 600x80), which product is the best-selling product by highest quantity sold?',
        options: ['Laptop', 'Smartphone', 'Headphones', 'Tablet'],
        correctIndex: 2,
        explanation: 'Headphones sold 300 units (highest quantity), whereas Smartphone earned the highest revenue ($96,000).',
      },
    ],
    relatedLab: 'pipeline',
  },
  {
    id: 'numpy-arrays',
    order: 3,
    title: 'NumPy Multi-Dimensional Arrays and Random Seeds',
    shortTitle: 'NumPy & Random Seeds',
    summary: 'Building 1D and 2D NumPy arrays with exact shapes, inclusive integer bounds, and reproducible random seeds.',
    plainWords: 'NumPy stores grids of numbers in contiguous C memory so math across rows and columns runs in one vectorized call. Most exam mistakes come from forgetting that randint excludes its upper bound or picking a shape that clashes with Q3.',
    keyConcepts: [
      { term: 'Reproducible seed', syntax: 'np.random.seed(42)', detail: 'Fixes the pseudo-random sequence so every rerun produces identical numbers for grading.' },
      { term: 'Inclusive integer range', syntax: 'np.random.randint(0, 101, size=(3, 5))', detail: 'high=101 includes 100; high=6 includes 5 in a 1-to-5 rating scale.' },
      { term: '2D Shape alignment', syntax: 'size=(rows, cols)', detail: 'Check Q3 before coding Q1: 3 exam rows by 5 student columns avoids transposing later.' },
      { term: 'Array inspection', syntax: 'arr.shape, arr.ndim, arr.dtype', detail: 'Confirms dimensions and data type before passing the array into Pandas.' },
    ],
    workedExampleTitle: 'Exam scores (3 x 5) and GPS zones (1,000,) with fixed seed',
    workedExampleCode: `import numpy as np

np.random.seed(42)
# 3 Final Exam subjects x 5 Students, marks [0, 100] inclusive
exam_marks = np.random.randint(0, 101, size=(3, 5))

# 1D array of 1,000 GPS zones [1, 5] inclusive
zones = np.random.randint(1, 6, size=1000)

print("exam_marks shape:", exam_marks.shape)
print("zones shape:", zones.shape, "min/max:", zones.min(), zones.max())`,
    workedExampleOutput: `exam_marks shape: (3, 5)
zones shape: (1000,) min/max: 1 5`,
    comparisons: [
      {
        title: 'Exclusive Upper Bound in randint',
        wrongCode: `ratings = np.random.randint(1, 5, size=1000)`,
        wrongNote: 'Generates only {1, 2, 3, 4} and completely drops rating 5 ("excellent" / "Max Sprint").',
        rightCode: `ratings = np.random.randint(1, 6, size=1000)`,
        rightNote: 'Generates all five integers {1, 2, 3, 4, 5} inclusively.',
      },
      {
        title: 'One 2D Array vs Multiple 1D Arrays',
        wrongCode: `p1 = np.random.randint(0, 101, 4)\np2 = np.random.randint(0, 101, 4)  # 7 separate arrays`,
        wrongNote: 'Violates "Create ONE (1) multi-dimensional NumPy array".',
        rightCode: `shooting = np.random.randint(0, 101, size=(7, 4))`,
        rightNote: 'Stores all 7 players across 4 positions in a single 2D NumPy array.',
      },
    ],
    checks: [
      {
        id: 'np-1',
        question: 'Which call generates a 7 x 4 NumPy array of random integers between 0 and 100 inclusive?',
        options: [
          'np.random.randint(0, 100, size=(7, 4))',
          'np.random.randint(0, 101, size=(7, 4))',
          'np.random.randint(1, 100, size=(4, 7))',
          'np.arange(0, 101).reshape(7, 4)',
        ],
        correctIndex: 1,
        explanation: 'np.random.randint(low, high) draws from [low, high), so high must be 101 to include 100.',
      },
      {
        id: 'np-2',
        question: 'What is the shape of np.random.randint(1, 6, size=1000)?',
        options: ['(1000, 5)', '(1, 1000)', '(1000,)', '(5, 1000)'],
        correctIndex: 2,
        explanation: 'Passing an integer size=1000 produces a 1D NumPy array with shape (1000,).',
      },
      {
        id: 'np-3',
        question: 'Why does May 2026 Q2(a)(i) require configuring a random seed?',
        options: [
          'To guarantee reproducible values across reruns and downstream Q3/Q4 outputs',
          'To make integers sort in ascending order',
          'To prevent negative numbers in randint',
          'NumPy raises an error without a seed',
        ],
        correctIndex: 0,
        explanation: 'A fixed seed ensures identical random draws every time the notebook executes.',
      },
    ],
    relatedLab: 'stats-viz',
  },
  {
    id: 'descriptive-stats',
    order: 4,
    title: 'Descriptive Statistics and User-Defined Functions',
    shortTitle: 'Stats & Python UDFs',
    summary: 'Writing modular Python functions for mean, mode, median, and sample standard deviation (ddof=1) on NumPy data.',
    plainWords: 'Every single OAS5073 exam tests Question 2 with 1,000 simulated ratings from 1 to 5. Know two traps cold: NumPy has no np.mode() function, and np.std() defaults to population standard deviation (ddof=0) unless you specify ddof=1.',
    keyConcepts: [
      { term: 'Mean & Median', syntax: 'np.mean(arr), np.median(arr)', detail: 'Center metrics directly built into NumPy.' },
      { term: 'Mode without errors', syntax: 'vals, cnts = np.unique(arr, return_counts=True)', detail: 'Pure NumPy mode (or statistics.multimode) avoids AttributeError on missing np.mode().' },
      { term: 'Sample Std Dev', syntax: 'np.std(arr, ddof=1)', detail: 'Divides by N - 1 (Bessel correction), explicitly required in May 2026 Q2(a)(ii).' },
      { term: 'Population Std Dev', syntax: 'np.std(arr, ddof=0)', detail: 'NumPy default (divides by N); differs slightly from sample standard deviation.' },
    ],
    workedExampleTitle: 'Reusable descriptive statistics UDF for 1,000 samples',
    workedExampleCode: `import numpy as np

def compute_stats(arr):
    mean_v = np.mean(arr)
    median_v = np.median(arr)
    vals, counts = np.unique(arr, return_counts=True)
    mode_v = int(vals[np.argmax(counts)])
    sample_sd = np.std(arr, ddof=1)
    print(f"Mean={mean_v:.4f}, Mode={mode_v}, Median={median_v:.1f}, Sample SD={sample_sd:.4f}")

np.random.seed(42)
compute_stats(np.random.randint(1, 6, size=1000))`,
    workedExampleOutput: `Mean=3.0040, Mode=1, Median=3.0, Sample SD=1.4332`,
    comparisons: [
      {
        title: 'Population vs Sample Standard Deviation',
        wrongCode: `sample_std = np.std(intensity_zones)  # Uses ddof=0!`,
        wrongNote: 'Computes population SD (1.4325), losing marks when the prompt asks for sample SD.',
        rightCode: `sample_std = np.std(intensity_zones, ddof=1)`,
        rightNote: 'Computes exact sample SD (1.4332) dividing by N - 1.',
      },
      {
        title: 'Non-Existent np.mode() Call',
        wrongCode: `mode_val = np.mode(intensity_zones)  # AttributeError!`,
        wrongNote: 'NumPy does not define a mode() function.',
        rightCode: `vals, counts = np.unique(intensity_zones, return_counts=True)\nmode_val = vals[counts == counts.max()]`,
        rightNote: 'Works with pure NumPy and cleanly handles bimodal ties.',
      },
    ],
    checks: [
      {
        id: 'ds-1',
        question: 'Which parameter turns np.std(arr) into the SAMPLE standard deviation required in May 2026 Q2(a)(ii)?',
        options: ['sample=True', 'ddof=1', 'axis=1', 'bias=True'],
        correctIndex: 1,
        explanation: 'ddof=1 sets Delta Degrees of Freedom to 1 so the variance divides by N - 1.',
      },
      {
        id: 'ds-2',
        question: 'What happens if you run np.mode(ratings) in Python?',
        options: [
          'Returns the most frequent integer',
          'Returns a tuple of (mode, count)',
          'Raises AttributeError because NumPy has no mode function',
          'Returns the median instead',
        ],
        correctIndex: 2,
        explanation: 'Use np.unique(..., return_counts=True), statistics.multimode(), or scipy.stats.mode().',
      },
      {
        id: 'ds-3',
        question: 'For 1,000 uniformly distributed integers from 1 to 5, what theoretical mean do you expect around?',
        options: ['2.5', '3.0', '3.5', '5.0'],
        correctIndex: 1,
        explanation: 'The expected mean of discrete uniform {1, 2, 3, 4, 5} is (1 + 5) / 2 = 3.0.',
      },
    ],
    relatedLab: 'stats-viz',
  },
  {
    id: 'pandas-dataframes',
    order: 5,
    title: 'Pandas DataFrames: Indexing, Filtering, and Mapping',
    shortTitle: 'Pandas DataFrames',
    summary: 'Constructing DataFrames from NumPy or dicts, axis=0 vs axis=1 averages, .loc/.iloc slicing, boolean masks, .map(), and np.where().',
    plainWords: 'Think of a Pandas DataFrame as a labeled spreadsheet in Python. Columns are selected with brackets df["col"], rows by label with df.loc["JAN"], rows by position with df.iloc[0:2], and compound filters always wrap each test in parentheses joined by &.',
    keyConcepts: [
      { term: 'Axis averages', syntax: 'df.mean(axis=0) vs df.mean(axis=1)', detail: 'axis=0 averages down each column (per student/product); axis=1 averages across each row (per exam/month).' },
      { term: 'Label vs position slicing', syntax: '.loc["JAN":"MAR"] vs .iloc[0:2]', detail: '.loc stop label is INCLUSIVE; .iloc stop index is EXCLUSIVE.' },
      { term: 'Compound boolean filter', syntax: 'sales[(sales >= 80) & (sales <= 89)]', detail: 'Bitwise & with parentheses around each comparison; Python "and" raises ValueError.' },
      { term: 'Dictionary mapping', syntax: 'df["Zone_Label"] = df["Exertion_Zone"].map(zone_map)', detail: 'Translates integer zone codes into descriptive text labels cleanly.' },
      { term: 'Conditional column', syntax: 'np.where(df["Exertion_Zone"].isin([4, 5]), "High Risk", "Normal")', detail: 'Creates binary risk flags across all rows in one vectorized expression.' },
    ],
    workedExampleTitle: 'Sep 2025 Q3 indexing, filtering, and updating',
    workedExampleCode: `import pandas as pd

sales = pd.DataFrame({
    'Product1': [87, 96, 70],
    ' Product2': [100, 87, 90],
    ' Product3': [94, 77, 90],
})
sales.columns = sales.columns.str.strip()
sales.index = ['JAN', 'FEB', 'MAR']

# Slice JAN & MAR for first two products
print(sales.loc[['JAN', 'MAR'], ['Product1', 'Product2']])
# Update FEB, Product3 from 77 to 87
sales.at['FEB', 'Product3'] = 87`,
    workedExampleOutput: `     Product1  Product2
JAN        87       100
MAR        70        90`,
    comparisons: [
      {
        title: 'Using Python "and" Instead of Bitwise "&"',
        wrongCode: `sales[sales >= 80 and sales <= 89]  # ValueError!`,
        wrongNote: 'Python cannot evaluate the truth value of an entire DataFrame.',
        rightCode: `sales[(sales >= 80) & (sales <= 89)]`,
        rightNote: 'Parentheses bind comparisons first, then & combines boolean masks element-wise.',
      },
      {
        title: 'String Keys in .map() Against Integer Column',
        wrongCode: `zone_map = {"1": "Recovery", "2": "Aerobic"}  # Produces all NaN!`,
        wrongNote: 'Exertion_Zone holds integers, so string keys never match.',
        rightCode: `zone_map = {1: "Recovery", 2: "Aerobic", 3: "Threshold", 4: "Anaerobic", 5: "Max Sprint"}`,
        rightNote: 'Integer keys match Exertion_Zone values cleanly.',
      },
    ],
    checks: [
      {
        id: 'pd-1',
        question: 'In a DataFrame with 3 Final Exam rows and 5 Student columns, what does df.mean(axis=1) compute?',
        options: [
          'Average grade of each student across the 3 exams',
          'Class average for each Final Exam',
          'Overall single scalar mean of all 15 numbers',
          'Standard deviation of each column',
        ],
        correctIndex: 1,
        explanation: 'axis=1 averages across columns within each row, giving one class average per Final Exam row.',
      },
      {
        id: 'pd-2',
        question: 'How many rows does sales.loc["JAN":"MAR"] return when index is ["JAN", "FEB", "MAR"]?',
        options: ['1 row', '2 rows', '3 rows (inclusive)', 'Raises KeyError'],
        correctIndex: 2,
        explanation: 'Label slicing with .loc[start:stop] includes both the start and stop labels.',
      },
      {
        id: 'pd-3',
        question: 'Why should you run sales.columns = sales.columns.str.strip() on Sep 2025 FIGURE Q3?',
        options: [
          'Because FIGURE Q3 has leading spaces in " Product2" through " Product5"',
          'To convert column names to lowercase',
          'To remove rows containing NaN',
          'Because Pandas rejects numeric digits in column names',
        ],
        correctIndex: 0,
        explanation: 'Stripping leading whitespace prevents KeyError when selecting sales["Product3"] or .at["FEB", "Product3"].',
      },
    ],
    relatedLab: 'pandas-query',
  },
  {
    id: 'matplotlib-viz',
    order: 6,
    title: 'Data Visualization with Matplotlib',
    shortTitle: 'Matplotlib Charts',
    summary: 'Discrete-binned histograms for feedback ratings and conditionally color-coded bar charts with grids, legends, and tight_layout().',
    plainWords: 'Good exam charts never dump raw arrays into default plots. Aggregate categorical counts first with value_counts().reindex(...), assign conditional bar colors dynamically from the labels, add a horizontal grid behind the bars, and call plt.tight_layout() before plt.show().',
    keyConcepts: [
      { term: 'Figure sizing', syntax: 'fig, ax = plt.subplots(figsize=(12, 5))', detail: 'Explicit canvas dimensions prevent cramped axis labels.' },
      { term: 'Aggregate before bar chart', syntax: 'counts = df["Zone_Label"].value_counts().reindex(order)', detail: 'Counts each label and preserves physiological zone order.' },
      { term: 'Conditional colors', syntax: '["#C84B31" if z in {"Anaerobic", "Max Sprint"} else "#2D6A4F" for z in counts.index]', detail: 'Derives bar colors directly from each label so ordering changes never miscolor bars.' },
      { term: 'Discrete histogram bins', syntax: 'bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5]', detail: 'Centers integer rating bars cleanly over x-ticks 1, 2, 3, 4, and 5.' },
      { term: 'Horizontal grid & layout', syntax: 'ax.grid(axis="y", alpha=0.45); plt.tight_layout(); plt.show()', detail: 'Horizontal reference lines improve readability and tight_layout stops cropped labels.' },
    ],
    workedExampleTitle: 'Conditional risk bar chart (May 2026 Q4 pattern)',
    workedExampleCode: `import matplotlib.pyplot as plt

order = ["Recovery", "Aerobic", "Threshold", "Anaerobic", "Max Sprint"]
counts = df["Zone_Label"].value_counts().reindex(order)
colors = ["#C84B31" if z in {"Anaerobic", "Max Sprint"} else "#2D6A4F" for z in counts.index]

fig, ax = plt.subplots(figsize=(12, 5))
ax.bar(counts.index, counts.values, color=colors)
ax.set_title("Training Session Frequency by Exertion Zone")
ax.set_xlabel("Exertion Zone")
ax.set_ylabel("Session Count")
ax.grid(axis="y", linestyle="--", alpha=0.45)
plt.tight_layout()
plt.show()`,
    workedExampleOutput: `Rendered 12 x 5 figure:
  Normal bars (#2D6A4F): Recovery (210), Aerobic (190), Threshold (190)
  High Risk bars (#C84B31): Anaerobic (206), Max Sprint (204)`,
    comparisons: [
      {
        title: 'Plotting Raw Strings vs Aggregated Counts',
        wrongCode: `plt.bar(df["Zone_Label"], df["Exertion_Zone"])  # Plots 1,000 overlapping bars!`,
        wrongNote: 'Fails to aggregate frequency counts per Zone_Label.',
        rightCode: `counts = df["Zone_Label"].value_counts().reindex(order)\nax.bar(counts.index, counts.values, color=colors)`,
        rightNote: 'Aggregates frequencies cleanly into 5 ordered bars.',
      },
      {
        title: 'Calling tight_layout() After show()',
        wrongCode: `plt.show()\nplt.tight_layout()  # Runs on an empty new figure!`,
        wrongNote: 'plt.show() flushes/closes the current canvas first.',
        rightCode: `plt.tight_layout()\nplt.show()`,
        rightNote: 'Adjusts margins before rendering the final chart.',
      },
    ],
    checks: [
      {
        id: 'mv-1',
        question: 'Which Matplotlib call adds ONLY a subtle horizontal background grid?',
        options: [
          'ax.grid(axis="x", alpha=0.4)',
          'ax.grid(axis="y", linestyle="--", alpha=0.45)',
          'ax.axhline(0)',
          'plt.tight_layout(grid=True)',
        ],
        correctIndex: 1,
        explanation: 'axis="y" draws gridlines perpendicular to the y-axis, which are horizontal lines across the chart.',
      },
      {
        id: 'mv-2',
        question: 'Why pass bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5] to plt.hist() for ratings 1 to 5?',
        options: [
          'To center each discrete integer bar cleanly over ticks 1, 2, 3, 4, and 5',
          'Because plt.hist() rejects integer data without decimals',
          'To convert ratings into percentages',
          'To hide rating 5',
        ],
        correctIndex: 0,
        explanation: 'Half-integer bin boundaries place each integer squarely in the middle of its own bin.',
      },
      {
        id: 'mv-3',
        question: 'Before plotting a frequency bar chart from df["Zone_Label"], what must you do first?',
        options: [
          'Sort the DataFrame by index',
          'Aggregate counts per Zone_Label using .value_counts()',
          'Convert strings to floats',
          'Drop all Normal risk rows',
        ],
        correctIndex: 1,
        explanation: 'Bar charts require one height per category, computed via .value_counts() (optionally reindexed in order).',
      },
    ],
    relatedLab: 'stats-viz',
  },
];
