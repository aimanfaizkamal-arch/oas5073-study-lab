import type { CheatSheetItem, ExamTrap, MethodDecision, MockQuestion } from '../types';

export const CHEAT_SHEET_ITEMS: CheatSheetItem[] = [
  {
    id: 'cs-split',
    category: 'Python core',
    name: 'str.split(sep)',
    syntax: 'raw.split(",")',
    purpose: 'Splits a delimited string into a list of substrings.',
    examNote: 'May 2026 Q1(a): split on "," first, then "-" inside loop.',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'cs-upper',
    category: 'Python core',
    name: 'str.strip().upper()',
    syntax: 'name.strip().upper()',
    purpose: 'Trims leading/trailing whitespace and converts text to ALL CAPS.',
    examNote: 'May 2026 Q1(a): produces "MOHD" (do not use .capitalize()).',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'cs-float',
    category: 'Python core',
    name: 'float(x)',
    syntax: 'float("450.50")',
    purpose: 'Converts a numeric string into a Python floating-point number.',
    examNote: 'Prints 450.5 in tuple representation, matching May 2026 Q1(a).',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'cs-tuple',
    category: 'Python core',
    name: 'Immutable tuple in list',
    syntax: 'records.append((cid, name, amount))',
    purpose: 'Protects one record from accidental mutation while keeping the list extendable.',
    examNote: 'Tested directly in May 2026 Q1(a) and Q4 across all 2024/2025 papers.',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'cs-dict-get',
    category: 'Python core',
    name: 'dict.get(key, default)',
    syntax: 'rev[p] = rev.get(p, 0.0) + price * qty',
    purpose: 'Safely initializes and accumulates totals by key without KeyError.',
    examNote: 'Essential in Q4 retail analysis so repeated products/dates aggregate cleanly.',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'cs-seed',
    category: 'NumPy',
    name: 'np.random.seed(n)',
    syntax: 'np.random.seed(42)',
    purpose: 'Fixes the pseudo-random number generator for reproducible exam outputs.',
    examNote: 'Explicitly graded in May 2026 Q2(a)(i).',
    topicId: 'numpy-arrays',
  },
  {
    id: 'cs-randint',
    category: 'NumPy',
    name: 'np.random.randint(low, high, size)',
    syntax: 'np.random.randint(0, 101, size=(3, 5))',
    purpose: 'Generates random integers in half-open interval [low, high).',
    examNote: 'Add +1 to upper bound! Use 101 for [0, 100] and 6 for [1, 5].',
    topicId: 'numpy-arrays',
  },
  {
    id: 'cs-mean-median',
    category: 'Statistics',
    name: 'np.mean() and np.median()',
    syntax: 'np.mean(arr), np.median(arr)',
    purpose: 'Computes arithmetic average and 50th percentile of a NumPy array.',
    examNote: 'Tested in Q2 of every single OAS5073 exam paper.',
    topicId: 'descriptive-stats',
  },
  {
    id: 'cs-std',
    category: 'Statistics',
    name: 'np.std(arr, ddof=1)',
    syntax: 'np.std(zones, ddof=1)',
    purpose: 'Computes SAMPLE standard deviation (dividing by N - 1).',
    examNote: 'Default ddof=0 is population SD! Always set ddof=1 for sample SD.',
    topicId: 'descriptive-stats',
  },
  {
    id: 'cs-mode',
    category: 'Statistics',
    name: 'np.unique(..., return_counts=True)',
    syntax: 'vals, cnts = np.unique(arr, return_counts=True)',
    purpose: 'Finds frequency counts so you can extract the mode(s) without SciPy.',
    examNote: 'NumPy has no np.mode(); statistics.multimode(arr.tolist()) also works.',
    topicId: 'descriptive-stats',
  },
  {
    id: 'cs-df-numpy',
    category: 'Pandas',
    name: 'pd.DataFrame(arr, index, columns)',
    syntax: 'pd.DataFrame(marks, index=exams, columns=students)',
    purpose: 'Converts a 2D NumPy array into a labeled table.',
    examNote: 'Verify array shape matches (len(index), len(columns)).',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-str-strip',
    category: 'Pandas',
    name: 'df.columns.str.strip()',
    syntax: 'sales.columns = sales.columns.str.strip()',
    purpose: 'Removes stray leading/trailing spaces from DataFrame column headers.',
    examNote: 'Prevents KeyError on Sep 2025 FIGURE Q3 (" Product2" to " Product5").',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-df-mean',
    category: 'Pandas',
    name: 'df.mean(axis=0 / 1)',
    syntax: 'df.mean(axis=0)  # per column\ndf.mean(axis=1)  # per row',
    purpose: 'Computes column-wise or row-wise averages.',
    examNote: 'Students as columns -> axis=0; Final Exams as rows -> axis=1.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-loc-iloc',
    category: 'Pandas',
    name: 'df.loc[] vs df.iloc[]',
    syntax: 'sales.loc["JAN":"MAR"]\nsales.iloc[0:2]',
    purpose: 'Selects rows/columns by label (inclusive stop) or integer position (exclusive stop).',
    examNote: 'Core of Sep 2025 Q3(a)(iii) Tasks 4 to 7.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-bool-mask',
    category: 'Pandas',
    name: 'Compound boolean filtering',
    syntax: 'sales[(sales >= 80) & (sales <= 89)]',
    purpose: 'Filters values meeting multiple criteria simultaneously.',
    examNote: 'Always wrap each condition in parentheses and use & (never "and").',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-at',
    category: 'Pandas',
    name: 'df.at[row, col] = val',
    syntax: 'sales.at["FEB", "Product3"] = 87',
    purpose: 'Fast, explicit scalar cell update by row and column label.',
    examNote: 'Directly answers Sep 2025 Q3(a)(iii) Task 10.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-map',
    category: 'Pandas',
    name: 'Series.map(dict)',
    syntax: 'df["Zone_Label"] = df["Exertion_Zone"].map(zone_map)',
    purpose: 'Maps column values to new labels via a Python dictionary.',
    examNote: 'Tested in May 2026 Q3(b)(i); ensure key types match column dtype.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-np-where',
    category: 'Pandas',
    name: 'np.where(cond, true_val, false_val)',
    syntax: 'np.where(df["Exertion_Zone"].isin([4, 5]), "High Risk", "Normal")',
    purpose: 'Vectorized if/else column creation.',
    examNote: 'Clean one-liner for May 2026 Q3(b)(ii).',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'cs-hist',
    category: 'Matplotlib',
    name: 'plt.hist(data, bins=...)',
    syntax: 'plt.hist(ratings, bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5], rwidth=0.78)',
    purpose: 'Plots frequency histogram aligned on discrete integer categories.',
    examNote: 'Used in Q2 across May 2024, Jan 2025, and Sep 2025.',
    topicId: 'matplotlib-viz',
  },
  {
    id: 'cs-bar',
    category: 'Matplotlib',
    name: 'ax.bar(labels, values, color=...)',
    syntax: 'ax.bar(counts.index, counts.values, color=bar_colors)',
    purpose: 'Plots aggregated categorical frequencies with per-bar conditional colors.',
    examNote: 'Aggregate via .value_counts().reindex(order) first (May 2026 Q4).',
    topicId: 'matplotlib-viz',
  },
  {
    id: 'cs-grid-layout',
    category: 'Matplotlib',
    name: 'ax.grid(axis="y") & plt.tight_layout()',
    syntax: 'ax.set_axisbelow(True)\nax.grid(axis="y", linestyle="--", alpha=0.45)\nplt.tight_layout()\nplt.show()',
    purpose: 'Adds horizontal reference gridlines behind bars and prevents cropped labels.',
    examNote: 'Always call plt.tight_layout() BEFORE plt.show().',
    topicId: 'matplotlib-viz',
  },
];

export const METHOD_DECISIONS: MethodDecision[] = [
  {
    id: 'md-randint',
    scenario: 'Generate random integers between 0 and 100 inclusive (or 1 and 5 inclusive)',
    recommended: 'np.random.randint(low, high + 1, size=...)',
    code: 'scores = np.random.randint(0, 101, size=(3, 5))\nzones = np.random.randint(1, 6, size=1000)',
    why: 'randint uses a half-open interval [low, high), so adding 1 to high includes the upper endpoint.',
    pitfall: 'Writing randint(1, 5) silently omits 5.',
    topicId: 'numpy-arrays',
  },
  {
    id: 'md-sample-sd',
    scenario: 'Compute sample standard deviation of a NumPy array',
    recommended: 'np.std(arr, ddof=1)',
    code: 'sample_sd = np.std(intensity_zones, ddof=1)',
    why: 'Setting ddof=1 divides variance by N - 1 instead of N.',
    pitfall: 'Default np.std(arr) uses ddof=0 (population SD).',
    topicId: 'descriptive-stats',
  },
  {
    id: 'md-mode',
    scenario: 'Find the mode (most frequent integer) in a NumPy array',
    recommended: 'np.unique(..., return_counts=True) or statistics.multimode()',
    code: 'vals, counts = np.unique(arr, return_counts=True)\nmodes = vals[counts == counts.max()]',
    why: 'Works with pure NumPy and accurately returns all tied modes.',
    pitfall: 'Calling np.mode(arr) crashes with AttributeError.',
    topicId: 'descriptive-stats',
  },
  {
    id: 'md-parse-text',
    scenario: 'Parse raw comma-and-hyphen string into a mutable list of immutable tuples',
    recommended: '.split(","), .split("-"), .strip().upper(), float(), tuple inside list',
    code: 'records = []\nfor seg in raw.split(","):\n    cid, name, amt = seg.split("-")\n    records.append((cid.strip(), name.strip().upper(), float(amt.strip())))',
    why: 'Tuples protect record integrity while the outer list aggregates records cleanly.',
    pitfall: 'Using .capitalize() instead of .upper() gives "Mohd" instead of "MOHD".',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'md-axis-mean',
    scenario: 'Get average per column (student/product) vs average per row (exam/month)',
    recommended: 'df.mean(axis=0) for columns, df.mean(axis=1) for rows',
    code: 'per_student = df.mean(axis=0)\nper_exam = df.mean(axis=1)',
    why: 'axis=0 collapses rows down each column; axis=1 collapses columns across each row.',
    pitfall: 'Swapping axis=0 and axis=1 returns the wrong grouping.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'md-slice-range',
    scenario: 'Filter DataFrame cells between 80 and 89 inclusive',
    recommended: 'Compound boolean mask with parentheses and &',
    code: 'sales[(sales >= 80) & (sales <= 89)]',
    why: 'Element-wise bitwise & combines two boolean DataFrames without ambiguity.',
    pitfall: 'Using Python "and" raises ValueError.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'md-map-dict',
    scenario: 'Map integer codes (1 to 5) into text labels in a new Pandas column',
    recommended: 'Series.map(python_dict)',
    code: 'zone_map = {1: "Recovery", 2: "Aerobic", 3: "Threshold", 4: "Anaerobic", 5: "Max Sprint"}\ndf["Zone_Label"] = df["Exertion_Zone"].map(zone_map)',
    why: 'Clean, readable, and directly satisfies dictionary-mapping prompts.',
    pitfall: 'String keys ("1") against int column produce all NaN.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'md-cond-col',
    scenario: 'Add a Risk_Status column ("High Risk" for zones 4 or 5, else "Normal")',
    recommended: 'np.where(condition, true_label, false_label)',
    code: 'df["Risk_Status"] = np.where(df["Exertion_Zone"].isin([4, 5]), "High Risk", "Normal")',
    why: 'Vectorized, concise, and fast across 1,000+ rows.',
    pitfall: 'Mismatched casing ("High risk" vs "High Risk") breaks downstream filtering.',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'md-cond-bar',
    scenario: 'Plot a Matplotlib bar chart with conditional risk colors and horizontal grid',
    recommended: 'value_counts().reindex(order) + color list comprehension + ax.grid(axis="y")',
    code: 'counts = df["Zone_Label"].value_counts().reindex(order)\ncolors = ["#C84B31" if z in {"Anaerobic", "Max Sprint"} else "#2D6A4F" for z in counts.index]\nax.bar(counts.index, counts.values, color=colors)\nax.grid(axis="y", linestyle="--", alpha=0.45)\nplt.tight_layout()\nplt.show()',
    why: 'Guarantees labels stay in physiological order and colors always match their risk tier.',
    pitfall: 'Calling plt.tight_layout() after plt.show() has no effect.',
    topicId: 'matplotlib-viz',
  },
];

export const EXAM_TRAPS: ExamTrap[] = [
  {
    id: 'trap-1',
    title: 'Exclusive upper bound in np.random.randint',
    whereSeen: 'May 2024 Q1/Q2, Jan 2025 Q1/Q2, Sep 2025 Q1b/Q2, May 2026 Q2a(i)',
    mistake: 'np.random.randint(0, 100) or randint(1, 5)',
    correctApproach: 'np.random.randint(0, 101) and randint(1, 6)',
    topicId: 'numpy-arrays',
  },
  {
    id: 'trap-2',
    title: 'Sample vs population standard deviation in NumPy',
    whereSeen: 'May 2026 Q2(a)(ii) (explicitly asks for sample SD)',
    mistake: 'np.std(arr) uses ddof=0 (population SD)',
    correctApproach: 'np.std(arr, ddof=1) for sample SD',
    topicId: 'descriptive-stats',
  },
  {
    id: 'trap-3',
    title: 'Calling non-existent np.mode()',
    whereSeen: 'Q2 across all four exam papers',
    mistake: 'np.mode(ratings) raises AttributeError',
    correctApproach: 'np.unique(arr, return_counts=True) or statistics.multimode()',
    topicId: 'descriptive-stats',
  },
  {
    id: 'trap-4',
    title: '.upper() vs .capitalize() on customer names',
    whereSeen: 'May 2026 Q1(a)',
    mistake: '"mohd".capitalize() produces "Mohd"',
    correctApproach: '"mohd".strip().upper() produces "MOHD" matching expected output',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'trap-5',
    title: 'Leading spaces in Sep 2025 FIGURE Q3 column names',
    whereSeen: 'Sep 2025 Q3(a)(i) to (iii)',
    mistake: 'Accessing sales["Product3"] directly throws KeyError because key is " Product3"',
    correctApproach: 'Clean headers immediately with sales.columns = sales.columns.str.strip()',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'trap-6',
    title: 'Using Python "and" in Pandas compound filters',
    whereSeen: 'Sep 2025 Q3(a)(iii) Task 9 (between 80 and 89)',
    mistake: 'sales[sales >= 80 and sales <= 89] raises ValueError',
    correctApproach: 'sales[(sales >= 80) & (sales <= 89)]',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'trap-7',
    title: 'Swapping axis=0 and axis=1 in df.mean()',
    whereSeen: 'May 2024 Q3, Jan 2025 Q3, Sep 2025 Q3(a)(ii)',
    mistake: 'Computing row averages when asked for student/product column averages',
    correctApproach: 'Check returned index labels: axis=0 -> columns, axis=1 -> rows',
    topicId: 'pandas-dataframes',
  },
  {
    id: 'trap-8',
    title: 'Confusing best-selling product (quantity) with top revenue product',
    whereSeen: 'May 2024 Q4, Jan 2025 Q4, Sep 2025 Q4',
    mistake: 'Reporting Smartphone ($96,000) as best-selling by quantity',
    correctApproach: 'Headphones is highest quantity sold (300 units); Smartphone is highest revenue',
    topicId: 'pipelines-tuples',
  },
  {
    id: 'trap-9',
    title: 'May 2024 Q1 paper typo (3 subjects vs 5 subjects)',
    whereSeen: 'May 2024 Q1',
    mistake: 'Blindly coding (5, 5) and crashing in Q3',
    correctApproach: 'Use shape (3, 5) per stem + Q3 and document the paper typo in a comment',
    topicId: 'numpy-arrays',
  },
  {
    id: 'trap-10',
    title: 'Plotting raw Zone_Label without value_counts() or putting tight_layout() after show()',
    whereSeen: 'May 2026 Q4(a) to (c)',
    mistake: 'plt.bar(df["Zone_Label"], ...) or calling tight_layout() after plt.show()',
    correctApproach: 'Aggregate with .value_counts().reindex(order), then plt.tight_layout() before plt.show()',
    topicId: 'matplotlib-viz',
  },
];

export const SUBMISSION_CHECKLIST = [
  'Read the cover instructions for exact file format: May 2026 requires ONE ZIP file containing ONE PDF and ONE Jupyter Notebook (.ipynb); earlier papers require ONE PDF or ZIP with .py files.',
  'Name the archive exactly as instructed: "ExaminationID_OAS5073" (no extra spaces or missing underscores).',
  'Keep total file size well under the 100 MB ULearnX upload limit.',
  'Place the exact question number as a comment (e.g., # Q2(a)(i)) at the top of every Jupyter Notebook cell.',
  'Run "Restart Kernel and Run All Cells" before exporting to PDF so every output, DataFrame preview, and Matplotlib figure renders cleanly in order.',
  'Only ONE submission is permitted on ULearnX (multiple uploads are not allowed): verify your PDF opens cleanly before clicking Submit.',
];

export const MOCK_EXAM_QUESTIONS: MockQuestion[] = [
  {
    id: 'mock-q1',
    number: 'Q1',
    title: 'Cloud Telemetry String Pipeline and Total Bandwidth Cost',
    marks: 25,
    topic: 'pipelines-tuples',
    prompt: 'A cloud operations team logs regional server usage in a single comma-separated string where each segment holds ServerID-Region-CostUSD separated by hyphens.',
    starterData: 'raw_logs = "srv01-ap_south-312.40,srv02-eu_west-890.00,srv03-us_east-1245.65,srv04-ap_south-410.25"',
    tasks: [
      'Parse raw_logs into a mutable list of immutable tuples (server_id, REGION_UPPER, float_cost).',
      'Iterate through the list to calculate and print the total cloud spend across all servers.',
      'Calculate and print total spend grouped by region using a dictionary.',
    ],
    modelCode: `raw_logs = "srv01-ap_south-312.40,srv02-eu_west-890.00,srv03-us_east-1245.65,srv04-ap_south-410.25"

records = []
for segment in raw_logs.split(","):
    srv_id, region, cost_str = segment.strip().split("-")
    records.append((srv_id.strip(), region.strip().upper(), float(cost_str.strip())))

print("Processed records:", records)

total_spend = 0.0
region_spend = {}
for _, region, cost in records:
    total_spend += cost
    region_spend[region] = region_spend.get(region, 0.0) + cost

print(f"Total Cloud Spend: \${total_spend:,.2f}")
for reg, amt in region_spend.items():
    print(f"  {reg:<10}: \${amt:,.2f}")`,
    modelOutput: `Processed records: [('srv01', 'AP_SOUTH', 312.4), ('srv02', 'EU_WEST', 890.0), ('srv03', 'US_EAST', 1245.65), ('srv04', 'AP_SOUTH', 410.25)]
Total Cloud Spend: $2,858.30
  AP_SOUTH  : $722.65
  EU_WEST   : $890.00
  US_EAST   : $1,245.65`,
    rubric: [
      { criterion: 'Splitting raw string by comma and hyphen with whitespace stripping', marks: 6 },
      { criterion: 'Uppercase region, float cost, immutable tuple per record inside mutable list', marks: 8 },
      { criterion: 'Loop accumulator computing total spend ($2,858.30)', marks: 5 },
      { criterion: 'Dictionary aggregation summing spend per region accurately', marks: 6 },
    ],
  },
  {
    id: 'mock-q2',
    number: 'Q2',
    title: 'NumPy Delivery Satisfaction Simulation and Statistics UDF',
    marks: 25,
    topic: 'descriptive-stats',
    prompt: 'A logistics company simulates 1,000 parcel delivery scores on an integer scale of 1 (Delayed) to 5 (Early/Perfect).',
    tasks: [
      'Set a reproducible random seed (42) and generate a 1D NumPy array of 1,000 integers in [1, 5] inclusive.',
      'Write a User Defined Function accepting the array that computes and prints mean, mode, median, and SAMPLE standard deviation (ddof=1).',
      'Return the summary values as a Python dictionary.',
    ],
    modelCode: `import numpy as np

np.random.seed(42)
delivery_scores = np.random.randint(1, 6, size=1000)

def summarize_delivery_scores(scores):
    mean_v = float(np.mean(scores))
    median_v = float(np.median(scores))
    vals, counts = np.unique(scores, return_counts=True)
    mode_v = vals[counts == counts.max()].tolist()
    sample_sd = float(np.std(scores, ddof=1))

    print(f"Mean      : {mean_v:.4f}")
    print(f"Mode      : {mode_v}")
    print(f"Median    : {median_v:.1f}")
    print(f"Sample SD : {sample_sd:.4f}")
    return {"mean": mean_v, "mode": mode_v, "median": median_v, "sample_sd": sample_sd}

summary = summarize_delivery_scores(delivery_scores)`,
    modelOutput: `Mean      : 3.0040
Mode      : [1]
Median    : 3.0
Sample SD : 1.4332`,
    rubric: [
      { criterion: 'Reproducible seed and 1D NumPy array of 1,000 integers in [1, 5] using high=6', marks: 6 },
      { criterion: 'UDF signature taking array parameter and returning dictionary', marks: 4 },
      { criterion: 'Correct mean, median, and error-free mode computation', marks: 9 },
      { criterion: 'Sample standard deviation using ddof=1', marks: 6 },
    ],
  },
  {
    id: 'mock-q3',
    number: 'Q3',
    title: 'Pandas Quarterly Branch Performance Manipulation and Flagging',
    marks: 25,
    topic: 'pandas-dataframes',
    prompt: 'Using a quarterly score dictionary with intentional leading spaces on column headers, clean, slice, filter, and update the DataFrame.',
    starterData: `branch_dict = {'BranchA': [88, 92, 74], ' BranchB': [95, 84, 91], ' BranchC': [79, 81, 90], ' BranchD': [93, 76, 85]}`,
    tasks: [
      'Create DataFrame branch_df, strip leading spaces from column names, and set row labels to ["Q1", "Q2", "Q3"].',
      'Compute average score per branch (axis=0) and average across all branches per quarter (axis=1).',
      'Display Q1 and Q3 rows for the first three branches only.',
      'Filter cells between 80 and 89 inclusive using & and update ("Q2", "BranchC") to 89.',
    ],
    modelCode: `import pandas as pd

branch_dict = {
    'BranchA': [88, 92, 74],
    ' BranchB': [95, 84, 91],
    ' BranchC': [79, 81, 90],
    ' BranchD': [93, 76, 85]
}

branch_df = pd.DataFrame(branch_dict)
branch_df.columns = branch_df.columns.str.strip()
branch_df.index = ['Q1', 'Q2', 'Q3']

print("Average per branch:\n", branch_df.mean(axis=0).round(2))
print("\nAverage per quarter:\n", branch_df.mean(axis=1).round(2))
print("\nQ1 & Q3, first 3 branches:\n", branch_df.loc[['Q1', 'Q3'], ['BranchA', 'BranchB', 'BranchC']])
print("\nValues 80 to 89:\n", branch_df[(branch_df >= 80) & (branch_df <= 89)])

branch_df.at['Q2', 'BranchC'] = 89
print("\nUpdated branch_df:\n", branch_df)`,
    modelOutput: `Average per branch:
BranchA    84.67
BranchB    90.00
BranchC    83.33
BranchD    84.67

Average per quarter:
Q1    88.75
Q2    83.25
Q3    85.00

Updated (Q2, BranchC) = 89`,
    rubric: [
      { criterion: 'Creating DataFrame, stripping whitespace headers, setting Q1/Q2/Q3 index', marks: 6 },
      { criterion: 'Correct axis=0 (per branch) and axis=1 (per quarter) means', marks: 6 },
      { criterion: 'Accurate .loc subset for Q1/Q3 and first 3 branches', marks: 5 },
      { criterion: 'Compound filter with & and parentheses, plus .at cell update to 89', marks: 8 },
    ],
  },
  {
    id: 'mock-q4',
    number: 'Q4',
    title: 'DataFrame Mapping and Conditional Matplotlib Risk Chart',
    marks: 25,
    topic: 'matplotlib-viz',
    prompt: 'Convert delivery_scores from Q2 into a Pandas DataFrame, map score labels, flag priority reviews, and build a conditionally colored Matplotlib bar chart.',
    tasks: [
      'Create df with column Score, map {1:"Delayed", 2:"Late", 3:"On Time", 4:"Fast", 5:"Early"} into Score_Label, and add Alert ("Review" if Score <= 2 else "OK").',
      'Create a 12 x 5 Matplotlib figure showing ordered counts per Score_Label.',
      'Color Delayed and Late bars in crimson (#C84B31) and On Time, Fast, Early in emerald (#2D6A4F), with title, axis labels, horizontal grid, legend, and plt.tight_layout().',
    ],
    modelCode: `import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.patches import Patch

df = pd.DataFrame({"Score": delivery_scores})
label_map = {1: "Delayed", 2: "Late", 3: "On Time", 4: "Fast", 5: "Early"}
df["Score_Label"] = df["Score"].map(label_map)
df["Alert"] = np.where(df["Score"].isin([1, 2]), "Review", "OK")

order = ["Delayed", "Late", "On Time", "Fast", "Early"]
counts = df["Score_Label"].value_counts().reindex(order, fill_value=0)
colors = ["#C84B31" if lbl in {"Delayed", "Late"} else "#2D6A4F" for lbl in counts.index]

fig, ax = plt.subplots(figsize=(12, 5))
ax.bar(counts.index, counts.values, color=colors, edgecolor="#1B2A24")
ax.set_title("Parcel Delivery Performance Distribution (N = 1,000)")
ax.set_xlabel("Delivery Outcome")
ax.set_ylabel("Number of Parcels")
ax.set_axisbelow(True)
ax.grid(axis="y", linestyle="--", alpha=0.45)
ax.legend(handles=[
    Patch(facecolor="#C84B31", label="Review Required (Scores 1 to 2)"),
    Patch(facecolor="#2D6A4F", label="On Target (Scores 3 to 5)"),
])
plt.tight_layout()
plt.show()`,
    modelOutput: `Alert Review count (seed=42): 400 parcels (Delayed=210, Late=190)
Rendered 12 x 5 conditional bar chart with horizontal grid and tight_layout().`,
    rubric: [
      { criterion: 'DataFrame creation, integer-keyed dictionary .map(), and np.where() Alert column', marks: 8 },
      { criterion: 'Ordered value_counts().reindex(order) aggregation and 12 x 5 figure', marks: 6 },
      { criterion: 'Conditional bar color logic separating Review vs OK categories', marks: 6 },
      { criterion: 'Title, axis labels, horizontal grid, legend, tight_layout() before show()', marks: 5 },
    ],
  },
];
