import type { ExamPaper } from '../types';

export const PAST_PAPERS: ExamPaper[] = [
  {
    id: 'may-2026',
    semester: 'May 2026 Semester',
    shortLabel: 'May 2026',
    examDate: '16 August 2026 (Sunday)',
    duration: '2:30 PM to 6:30 PM (4 hours)',
    formatNote: 'Online open-book final examination',
    submissionNote: 'Upload ONE (1) ZIP file in ULearnX containing ONE (1) PDF file and ONE (1) Jupyter Notebook file, named "ExaminationID_OAS5073".',
    totalMarks: 100,
    questions: [
      {
        id: 'may-2026-q1',
        number: 'Q1',
        title: 'Raw String Data Ingestion Pipeline & Total Spend',
        totalMarks: 25,
        topics: ['pipelines-tuples'],
        relatedLab: 'pipeline',
        stem: 'Assume that you are employed as a Data Analyst at a Data consultancy firm. You are assigned the task of developing a data ingestion pipeline to process raw, comma-separated customer transaction records stored as a single string.',
        figureTitle: 'Raw Data String',
        figureCode: '"101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67"',
        parts: [
          {
            id: 'may-2026-q1a',
            label: 'Part 1(a)',
            marks: 20,
            prompt: 'Each comma-separated segment sequentially contains a customer ID, Name, and Amount Spent separated by hyphens. Write a complete Python script using appropriate built-in data types and control flows to parse this raw text. Clean and standardize the dataset by capitalizing all customer names, converting numerical expenditures to floats, enforcing that each processed record is stored in an immutable data type, and aggregating them into a single mutable collection matching the exact output structure.',
            figureTitle: 'Expected Output Structure',
            figureCode: "[('101', 'MOHD', 450.5),\n ('102', 'ABDUL', 1200.0),\n ('103', 'LEE', 89.99),\n ('104', 'BABU', 665.67)]",
            hint: 'Split first by comma (",") to isolate each customer record, loop over the segments, split each segment by hyphen ("-"), use .upper() on the name, float() on the amount, pack into a tuple (immutable), and append to a list (mutable).',
            explanation: [
              'Split the raw string into individual customer records using raw_data.split(",").',
              'Initialize an empty mutable list (processed_records = []) to hold all cleaned records.',
              'Iterate through each segment with a for loop, splitting each segment on "-" into cust_id, name, and amount_str.',
              'Use .strip() to remove accidental whitespace, .upper() to convert names to uppercase ("MOHD", "ABDUL", "LEE", "BABU"), and float() to cast the expenditure.',
              'Store each record as a tuple (immutable data type) and append it to the mutable list.',
            ],
            pythonCode: `# Q1(a): Data Ingestion Pipeline
raw_data = "101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67"

# Mutable collection to aggregate processed records
processed_records = []

# Split the raw string by comma and iterate through each segment
for segment in raw_data.split(","):
    parts = segment.strip().split("-")
    if len(parts) == 3:
        customer_id = parts[0].strip()
        customer_name = parts[1].strip().upper()   # ALL CAPS as shown in expected output
        amount_spent = float(parts[2].strip())     # Convert numeric string to float

        # Store each individual record in an immutable tuple
        record = (customer_id, customer_name, amount_spent)
        processed_records.append(record)

print(processed_records)`,
            consoleOutput: `[('101', 'MOHD', 450.5), ('102', 'ABDUL', 1200.0), ('103', 'LEE', 89.99), ('104', 'BABU', 665.67)]`,
            traps: [
              'The prompt says "capitalizing all customer names", yet the expected output shows "MOHD", "ABDUL", "LEE", "BABU". Use .upper(), NOT .capitalize() (which would produce "Mohd").',
              'Do NOT cast customer_id to int: the expected output keeps IDs as strings (\'101\', \'102\', etc.).',
              'Notice the exam PDF has a tiny typesetting space in (\' 104\', \'BABU\', 665.67) even though the raw string has no space before 104. Calling .strip() produces clean data and is best practice.',
              'Each record must be a tuple (immutable) inside a list (mutable), NOT a list of lists or list of dicts.',
            ],
            markingScheme: [
              { criterion: 'Splitting raw string by comma into segments', marks: 3 },
              { criterion: 'Loop control flow iterating through segments and splitting by hyphen', marks: 4 },
              { criterion: 'Standardizing names to uppercase (.upper()) and stripping whitespace', marks: 4 },
              { criterion: 'Converting expenditure strings to float', marks: 3 },
              { criterion: 'Using immutable tuple per record inside a mutable list', marks: 4 },
              { criterion: 'Correct printed output matching required structure', marks: 2 },
            ],
            labLink: 'pipeline',
          },
          {
            id: 'may-2026-q1b',
            label: 'Part 1(b)',
            marks: 5,
            prompt: 'By making use of the list generated in part 1(a), write a code snippet that iterates through the list to compute and display the total amount spent by all the customers.',
            hint: 'Initialize total_spent = 0.0, use a for loop unpacking (cust_id, name, amount) or accessing record[2], accumulate total_spent += amount, and print formatted to 2 decimal places.',
            explanation: [
              'Because the question explicitly asks to iterate through the list, use an explicit for loop over processed_records.',
              'Unpack each tuple cleanly as customer_id, name, amount (or access index 2) and add amount to total_spent.',
              'Format the displayed total to 2 decimal places (:,.2f) to avoid binary floating-point artifacts.',
            ],
            pythonCode: `# Q1(b): Iterate through processed_records to compute total amount spent
total_spent = 0.0

for customer_id, name, amount in processed_records:
    total_spent += amount

print(f"Total amount spent by all customers: {total_spent:.2f}")`,
            consoleOutput: `Total amount spent by all customers: 2406.16`,
            traps: [
              'Using sum(r[2] for r in processed_records) gives the right value, but an explicit for loop directly satisfies "iterates through the list" on rubric-driven marking.',
              '450.5 + 1200.0 + 89.99 + 665.67 = 2406.16. Format with :.2f so Python does not print floating-point tails.',
            ],
            markingScheme: [
              { criterion: 'Accumulator variable initialized to 0.0', marks: 1 },
              { criterion: 'Loop iterating over the list from Part 1(a) and accessing the float amount', marks: 2 },
              { criterion: 'Accurate summation and formatted print display (2406.16)', marks: 2 },
            ],
            labLink: 'pipeline',
          },
        ],
      },
      {
        id: 'may-2026-q2',
        number: 'Q2',
        title: 'Sports Science GPS Workload Simulation & Descriptive Statistics UDF',
        totalMarks: 25,
        topics: ['numpy-arrays', 'descriptive-stats'],
        relatedLab: 'stats-viz',
        stem: 'A professional football club uses a wearable GPS tracking system to monitor player workloads during training sessions. High-Speed Running (HSR) distance is automatically categorized into five exertion zones (integers 1 to 5):',
        stemBullets: [
          '1 indicates "Recovery Zone" (0 to 100 meters)',
          '2 indicates "Aerobic Conditioning Zone" (101 to 250 meters)',
          '3 indicates "Threshold Exertion Zone" (251 to 400 meters)',
          '4 indicates "Anaerobic Power Zone" (401 to 600 meters)',
          '5 indicates "Maximal Sprint Intensity Zone" (Above 600 meters)',
        ],
        parts: [
          {
            id: 'may-2026-q2ai',
            label: 'Part 2(a)(i)',
            marks: 5,
            prompt: 'Configure a reproducible random seed and generate a 1D NumPy array containing 1,000 random training intensity zones represented as integers between 1 and 5 (inclusive).',
            hint: 'Set np.random.seed(42) (or np.random.default_rng(42)) before generating integers with high=6 so 5 is included.',
            explanation: [
              'Import numpy as np and fix a reproducible seed using np.random.seed(42) so every run yields identical data across Q2, Q3, and Q4.',
              'Call np.random.randint(1, 6, size=1000). Because the upper bound in randint(low, high) is exclusive, high must be 6 to include zone 5.',
            ],
            pythonCode: `# Q2(a)(i): Reproducible 1D NumPy array of 1,000 exertion zones (1 to 5 inclusive)
import numpy as np

np.random.seed(42)
intensity_zones = np.random.randint(1, 6, size=1000)

print("Array shape:", intensity_zones.shape)
print("Min zone:", intensity_zones.min(), "| Max zone:", intensity_zones.max())
print("First 15 zones:", intensity_zones[:15])`,
            consoleOutput: `Array shape: (1000,)
Min zone: 1 | Max zone: 5
First 15 zones: [4 5 3 5 5 2 3 3 3 5 4 3 5 2 4]`,
            traps: [
              'Passing (1, 5) to np.random.randint() only generates 1, 2, 3, 4 and completely omits zone 5 (Maximal Sprint). Always pass (1, 6).',
              'Forgetting np.random.seed(...) loses reproducibility marks.',
            ],
            markingScheme: [
              { criterion: 'Importing NumPy and setting a reproducible random seed', marks: 2 },
              { criterion: 'Generating 1D array of size 1000 with inclusive range [1, 5]', marks: 3 },
            ],
            labLink: 'stats-viz',
          },
          {
            id: 'may-2026-q2aii',
            label: 'Part 2(a)(ii)',
            marks: 20,
            prompt: 'Create a User Defined Function (UDF) that accepts the NumPy array generated in part a(i) and calculates and prints the primary descriptive statistics: average (mean), mode (most frequent zone), median, and sample standard deviation.',
            hint: 'Define def analyze_exertion_zones(zones_array): using np.mean(), np.median(), scipy.stats.mode() or np.unique(..., return_counts=True) for mode, and np.std(zones_array, ddof=1) for SAMPLE standard deviation.',
            explanation: [
              'Encapsulate all four descriptive statistics inside a single clean UDF that accepts the NumPy array as a parameter.',
              'Compute mean via np.mean(data) and median via np.median(data).',
              'Compute mode cleanly using np.unique(data, return_counts=True) (no external SciPy dependency required, and handles ties cleanly!) or scipy.stats.mode.',
              'Crucially, pass ddof=1 to np.std(data, ddof=1) because the question specifically asks for the SAMPLE standard deviation (dividing by n - 1 rather than n).',
            ],
            pythonCode: `# Q2(a)(ii): User Defined Function for Descriptive Statistics
def compute_workload_stats(zones_array):
    """Compute and print mean, mode, median, and sample standard deviation."""
    mean_val = np.mean(zones_array)
    median_val = np.median(zones_array)

    # Mode using pure NumPy (supports tie detection cleanly)
    unique_vals, counts = np.unique(zones_array, return_counts=True)
    max_count = counts.max()
    mode_vals = unique_vals[counts == max_count]
    mode_val = int(mode_vals[0]) if len(mode_vals) == 1 else mode_vals.tolist()

    # Sample standard deviation MUST use ddof=1 (divides by N - 1)
    sample_std = np.std(zones_array, ddof=1)

    print(f"Average (Mean) Zone        : {mean_val:.4f}")
    print(f"Mode (Most Frequent Zone)  : {mode_val} (count = {max_count})")
    print(f"Median Training Zone       : {median_val:.1f}")
    print(f"Sample Standard Deviation  : {sample_std:.4f}")

    return {
        "mean": mean_val,
        "mode": mode_val,
        "median": median_val,
        "sample_std": sample_std,
    }

stats_summary = compute_workload_stats(intensity_zones)`,
            consoleOutput: `Average (Mean) Zone        : 3.0040
Mode (Most Frequent Zone)  : 1 (count = 210)
Median Training Zone       : 3.0
Sample Standard Deviation  : 1.4332`,
            traps: [
              'NumPy np.std(arr) defaults to ddof=0 (population standard deviation = 1.4325). Because the prompt specifies SAMPLE standard deviation, you MUST write np.std(arr, ddof=1) (= 1.4332).',
              'NumPy does NOT have a np.mode() function! Trying to call np.mode() raises AttributeError. Use np.unique(..., return_counts=True) or scipy.stats.mode().',
              'Do not hardcode the global variable inside the UDF; pass the NumPy array as a function parameter.',
            ],
            markingScheme: [
              { criterion: 'Valid UDF signature accepting the NumPy array parameter and invoking it', marks: 4 },
              { criterion: 'Correct average (mean) calculation and print output', marks: 4 },
              { criterion: 'Correct mode calculation without AttributeError', marks: 4 },
              { criterion: 'Correct median calculation', marks: 4 },
              { criterion: 'Correct SAMPLE standard deviation using ddof=1', marks: 4 },
            ],
            labLink: 'stats-viz',
          },
        ],
      },
      {
        id: 'may-2026-q3',
        number: 'Q3',
        title: 'Pandas DataFrame Structuring, Dictionary Mapping & Risk Filtering',
        totalMarks: 25,
        topics: ['pandas-dataframes'],
        relatedLab: 'stats-viz',
        stem: 'A Pandas DataFrame is highly effective for structuring data in the form of tables. Write a Python script using the Pandas library to transform and analyze the 1,000 exertion zones from Q2(a)(i).',
        parts: [
          {
            id: 'may-2026-q3a',
            label: 'Part 3(a)',
            marks: 5,
            prompt: 'Referring to your solution in Q2 part a(i), convert the 1D NumPy array containing 1,000 intensity zones into a Pandas DataFrame named df. Name the initial column Exertion_Zone.',
            hint: 'Use pd.DataFrame({"Exertion_Zone": intensity_zones}) or pd.DataFrame(intensity_zones, columns=["Exertion_Zone"]).',
            explanation: [
              'Import pandas as pd and pass a dictionary mapping the exact column name "Exertion_Zone" to the 1D NumPy array intensity_zones.',
              'Verify the DataFrame shape is (1000, 1) and inspect the first rows with df.head().',
            ],
            pythonCode: `# Q3(a): Convert 1D NumPy array into Pandas DataFrame named df
import pandas as pd

df = pd.DataFrame({"Exertion_Zone": intensity_zones})
print(df.head())
print("DataFrame shape:", df.shape)`,
            consoleOutput: `   Exertion_Zone
0              4
1              5
2              3
3              5
4              5
DataFrame shape: (1000, 1)`,
            traps: [
              'Match exact capitalization and underscore: DataFrame variable must be named df and column must be Exertion_Zone.',
            ],
            markingScheme: [
              { criterion: 'Importing pandas and creating DataFrame named df from Q2 NumPy array', marks: 3 },
              { criterion: 'Exact column name Exertion_Zone', marks: 2 },
            ],
          },
          {
            id: 'may-2026-q3bi',
            label: 'Part 3(b)(i)',
            marks: 10,
            prompt: 'Enhance df by adding a text column Zone_Label mapped from Exertion_Zone using a Python dictionary: 1 -> "Recovery", 2 -> "Aerobic", 3 -> "Threshold", 4 -> "Anaerobic", 5 -> "Max Sprint".',
            hint: 'Define zone_mapping = {1: "Recovery", 2: "Aerobic", 3: "Threshold", 4: "Anaerobic", 5: "Max Sprint"} and apply df["Zone_Label"] = df["Exertion_Zone"].map(zone_mapping).',
            explanation: [
              'Create a Python dictionary with integer keys 1 through 5 matching the integer dtype of Exertion_Zone.',
              'Use Series.map(zone_mapping) to vectorize the lookup cleanly into the new Zone_Label column.',
            ],
            pythonCode: `# Q3(b)(i): Map Exertion_Zone integers to Zone_Label using a Python dictionary
zone_mapping = {
    1: "Recovery",
    2: "Aerobic",
    3: "Threshold",
    4: "Anaerobic",
    5: "Max Sprint",
}

df["Zone_Label"] = df["Exertion_Zone"].map(zone_mapping)
print(df.head())`,
            consoleOutput: `   Exertion_Zone  Zone_Label
0              4   Anaerobic
1              5  Max Sprint
2              3   Threshold
3              5  Max Sprint
4              5  Max Sprint`,
            traps: [
              'Dictionary keys must be integers (1, 2, 3, 4, 5), NOT strings ("1", "2"), otherwise .map() produces all NaN values!',
              'Check exact label spelling: "Max Sprint" (not "Maximal Sprint Intensity Zone").',
            ],
            markingScheme: [
              { criterion: 'Correct Python dictionary with exact integer keys and string labels', marks: 5 },
              { criterion: 'Vectorized mapping via .map() into column Zone_Label', marks: 5 },
            ],
          },
          {
            id: 'may-2026-q3bii',
            label: 'Part 3(b)(ii)',
            marks: 6,
            prompt: 'Add a second column Risk_Status based on a conditional rule: if Exertion_Zone is 4 or 5, set value to "High Risk"; for zones 1, 2, or 3, set value to "Normal".',
            hint: 'Use np.where(df["Exertion_Zone"].isin([4, 5]), "High Risk", "Normal") or df["Exertion_Zone"].apply(lambda z: "High Risk" if z >= 4 else "Normal").',
            explanation: [
              'np.where(condition, value_if_true, value_if_false) evaluates the condition across all 1,000 rows cleanly and concisely.',
              'Using df["Exertion_Zone"].isin([4, 5]) (or df["Exertion_Zone"] >= 4) classifies zones 4 and 5 as "High Risk" and zones 1, 2, 3 as "Normal".',
            ],
            pythonCode: `# Q3(b)(ii): Add conditional Risk_Status column
df["Risk_Status"] = np.where(
    df["Exertion_Zone"].isin([4, 5]),
    "High Risk",
    "Normal"
)

print(df.head(6))`,
            consoleOutput: `   Exertion_Zone  Zone_Label Risk_Status
0              4   Anaerobic   High Risk
1              5  Max Sprint   High Risk
2              3   Threshold      Normal
3              5  Max Sprint   High Risk
4              5  Max Sprint   High Risk
5              2     Aerobic      Normal`,
            traps: [
              'Match exact case sensitivity for "High Risk" and "Normal" because Part 3(c) filters on Risk_Status == "High Risk".',
            ],
            markingScheme: [
              { criterion: 'Accurate conditional logic separating zones {4, 5} from {1, 2, 3}', marks: 4 },
              { criterion: 'Assigned to column Risk_Status with exact text values', marks: 2 },
            ],
          },
          {
            id: 'may-2026-q3c',
            label: 'Part 3(c)',
            marks: 4,
            prompt: 'Filter the DataFrame to extract only the rows where Risk_Status is "High Risk". Store this subset in a new DataFrame called high_intensity_df. Calculate and print the total count of high-risk sessions and display the first 10 rows of high_intensity_df.',
            hint: 'high_intensity_df = df[df["Risk_Status"] == "High Risk"]. Use len(high_intensity_df) for count and high_intensity_df.head(10) to verify.',
            explanation: [
              'Use boolean indexing df[df["Risk_Status"] == "High Risk"].copy() to isolate the high-risk sessions safely.',
              'Compute the count with len(high_intensity_df) (or high_intensity_df.shape[0]) and display the first 10 rows using .head(10).',
            ],
            pythonCode: `# Q3(c): Filter high-risk sessions and verify first 10 rows
high_intensity_df = df[df["Risk_Status"] == "High Risk"].copy()

high_risk_count = len(high_intensity_df)
print(f"Total count of High Risk training sessions: {high_risk_count}")
print("\nFirst 10 rows of high_intensity_df:")
print(high_intensity_df.head(10))`,
            consoleOutput: `Total count of High Risk training sessions: 410

First 10 rows of high_intensity_df:
    Exertion_Zone  Zone_Label Risk_Status
0               4   Anaerobic   High Risk
1               5  Max Sprint   High Risk
3               5  Max Sprint   High Risk
4               5  Max Sprint   High Risk
9               5  Max Sprint   High Risk
10              4   Anaerobic   High Risk
12              5  Max Sprint   High Risk
14              4   Anaerobic   High Risk
16              4   Anaerobic   High Risk
17              5  Max Sprint   High Risk`,
            traps: [
              'Store the filtered subset in the exact variable name high_intensity_df.',
              'Do NOT use high_intensity_df.count() alone without noting it prints counts for every column; len(high_intensity_df) prints the exact scalar session count.',
            ],
            markingScheme: [
              { criterion: 'Boolean filtering into high_intensity_df', marks: 2 },
              { criterion: 'Printing total count and displaying first 10 rows with .head(10)', marks: 2 },
            ],
          },
        ],
      },
      {
        id: 'may-2026-q4',
        number: 'Q4',
        title: 'Matplotlib Frequency Bar Chart with Conditional Risk Coloring',
        totalMarks: 25,
        topics: ['matplotlib-viz'],
        relatedLab: 'stats-viz',
        stem: 'Using the final processed Pandas DataFrame (df) from Q3, generate a structured data visualization layout using Matplotlib.',
        parts: [
          {
            id: 'may-2026-q4abc',
            label: 'Parts 4(a), 4(b), and 4(c)',
            marks: 25,
            prompt: 'Build a single figure canvas (e.g., 12 x 5 inches) with a bar chart showing the total frequency of each distinct Zone_Label. Apply conditional color-coding (high-intensity zones Anaerobic and Max Sprint in one unique color; lower-intensity zones Recovery, Aerobic, and Threshold in another). Add a clear chart title, distinct axis labels, a subtle horizontal background grid, explicit layout adjustments to prevent clipping, and render the plot.',
            bulletPoints: [
              '4(a) [10 marks]: 12 x 5 figure canvas, aggregate frequency counts of Zone_Label, draw bar chart.',
              '4(b) [10 marks]: Conditional color-coding separating {Anaerobic, Max Sprint} from {Recovery, Aerobic, Threshold}.',
              '4(c) [5 marks]: Chart title, x/y axis labels, subtle horizontal grid, plt.tight_layout(), and plt.show().',
            ],
            hint: 'Aggregate with df["Zone_Label"].value_counts().reindex(["Recovery", "Aerobic", "Threshold", "Anaerobic", "Max Sprint"]), build a color list via list comprehension, pass color=bar_colors to ax.bar(), enable ax.grid(axis="y", ...), call plt.tight_layout(), and plt.show().',
            explanation: [
              'Use .value_counts().reindex(zone_order) so the x-axis follows natural physiological exertion order (Recovery -> Max Sprint) instead of arbitrary frequency order.',
              'Create bar_colors dynamically with a conditional list comprehension checking if each label is in {"Anaerobic", "Max Sprint"}.',
              'Add legend Patch handles so a sports scientist immediately reads what each color represents without guessing.',
              'Call ax.set_axisbelow(True) before ax.grid(axis="y", linestyle="--", alpha=0.5) so horizontal gridlines sit cleanly behind the bars.',
              'Call plt.tight_layout() right before plt.show() to guarantee axis labels and titles are never cropped.',
            ],
            pythonCode: `# Q4(a), (b), (c): Structured Matplotlib Bar Chart with Conditional Risk Coloring
import matplotlib.pyplot as plt
from matplotlib.patches import Patch

# 4(a): Aggregate counts in logical exertion order
zone_order = ["Recovery", "Aerobic", "Threshold", "Anaerobic", "Max Sprint"]
zone_counts = df["Zone_Label"].value_counts().reindex(zone_order, fill_value=0)

# 4(b): Conditional color-coding based on risk profile
high_intensity_zones = {"Anaerobic", "Max Sprint"}
bar_colors = [
    "#C84B31" if label in high_intensity_zones else "#2D6A4F"
    for label in zone_counts.index
]

# Create single figure canvas (12 x 5 inches)
fig, ax = plt.subplots(figsize=(12, 5))

bars = ax.bar(
    zone_counts.index,
    zone_counts.values,
    color=bar_colors,
    edgecolor="#1B2A24",
    linewidth=0.8,
    width=0.62,
)

# Optional data labels on top of each bar for quick reading
for bar in bars:
    height = bar.get_height()
    ax.text(
        bar.get_x() + bar.get_width() / 2,
        height + 4,
        f"{int(height)}",
        ha="center",
        va="bottom",
        fontsize=10,
        fontweight="bold",
    )

# 4(c): Title, distinct axes labels, subtle horizontal grid, legend, tight layout
ax.set_title(
    "Training Session Frequency by GPS Exertion Zone (N = 1,000)",
    fontsize=14,
    fontweight="bold",
    pad=14,
)
ax.set_xlabel("Exertion Zone Label", fontsize=11, labelpad=8)
ax.set_ylabel("Number of Training Sessions", fontsize=11, labelpad=8)
ax.set_ylim(0, zone_counts.max() * 1.16)

ax.set_axisbelow(True)
ax.grid(axis="y", linestyle="--", alpha=0.45)

# Legend explaining the conditional colors
legend_handles = [
    Patch(facecolor="#2D6A4F", edgecolor="#1B2A24", label="Normal Intensity (Zones 1 to 3)"),
    Patch(facecolor="#C84B31", edgecolor="#1B2A24", label="High Risk Intensity (Zones 4 to 5)"),
]
ax.legend(handles=legend_handles, loc="upper right", frameon=True)

plt.tight_layout()
plt.show()`,
            consoleOutput: `Aggregated frequencies plotted (seed = 42):
  Recovery   : 210  [Normal  #2D6A4F]
  Aerobic    : 190  [Normal  #2D6A4F]
  Threshold  : 190  [Normal  #2D6A4F]
  Anaerobic  : 206  [High Risk #C84B31]
  Max Sprint : 204  [High Risk #C84B31]
Figure rendered at 12 x 5 inches with horizontal grid and tight_layout().`,
            traps: [
              'Plotting raw df["Zone_Label"] directly into plt.bar() fails! Always aggregate first with .value_counts().',
              'Hardcoding colors in order without checking labels breaks if value_counts() sorts descending by count. Always derive bar_colors conditionally from zone_counts.index.',
              'Remember axis="y" in ax.grid(axis="y", ...) because the question specifically asks for a subtle HORIZONTAL background grid.',
              'Always call plt.tight_layout() BEFORE plt.show() (calling it after plt.show() has no effect).',
            ],
            markingScheme: [
              { criterion: '4(a): Figure canvas 12 x 5, aggregating Zone_Label counts, drawing bar chart', marks: 10 },
              { criterion: '4(b): Conditional color-coding logic distinguishing High Risk vs Normal zones', marks: 10 },
              { criterion: '4(c): Title, x/y labels, horizontal grid, plt.tight_layout(), plt.show()', marks: 5 },
            ],
            labLink: 'stats-viz',
          },
        ],
      },
    ],
  },
  {
    id: 'sep-2025',
    semester: 'September 2025 Semester',
    shortLabel: 'Sep 2025',
    examDate: '6 December 2025 (Saturday)',
    duration: '2:30 PM to 6:30 PM (4 hours)',
    formatNote: 'Online open-book final examination',
    submissionNote: 'Upload ONE (1) PDF file in ULearnX named "ExaminationID_OAS5073" (max 100 MB).',
    totalMarks: 100,
    questions: [
      {
        id: 'sep-2025-q1',
        number: 'Q1',
        title: 'Big Data 5 Vs & Basketball Shooting NumPy Array',
        totalMarks: 25,
        topics: ['big-data', 'numpy-arrays'],
        stem: 'Part (a) tests conceptual Big Data architecture in a cloud-based enterprise; Part (b) tests multi-dimensional NumPy array creation and inclusive random number generation.',
        parts: [
          {
            id: 'sep-2025-q1a',
            label: 'Part 1(a)',
            marks: 10,
            prompt: 'In your role as a senior data analyst at a tech company focusing on cloud-based solutions, define what Big Data means and describe any FIVE (5) of its key "V"s, giving TWO (2) technical examples to show their importance and how they are used in real-life situations.',
            hint: 'Give a crisp definition (datasets whose scale, speed, and complexity exceed traditional RDBMS), explain Volume, Velocity, Variety, Veracity, and Value, then present two concrete cloud engineering architectures (e.g., Kafka + Spark Streaming telemetry, and Cloud Data Lakehouse fraud detection).',
            explanation: [
              'Structure your written answer into three clear headings so the examiner can award full marks effortlessly: (1) Definition of Big Data, (2) Five Key Vs, and (3) Two Technical Real-Life Cloud Examples.',
              'Ground each technical example in concrete cloud tools (Apache Kafka, Spark Structured Streaming, Amazon S3 / Azure Data Lake, Delta Lake, Snowflake) and explicitly tie back to the Vs.',
            ],
            writtenAnswer: [
              {
                heading: '1. Definition of Big Data (2 marks)',
                points: [
                  'Big Data refers to extremely large, fast-moving, and heterogeneous datasets whose volume, ingestion speed, and structural complexity exceed the storage, processing, and analytical capabilities of traditional single-node relational database management systems (RDBMS). Cloud-based distributed architectures (object storage, horizontally scaled clusters, and stream processors) are used to store, clean, and extract actionable intelligence from it.',
                ],
              },
              {
                heading: '2. Five Key "V"s of Big Data (5 marks)',
                points: [
                  'Volume: The sheer scale of data generated and stored (terabytes to petabytes), requiring distributed storage such as Amazon S3, Google Cloud Storage, or HDFS instead of vertical scaling.',
                  'Velocity: The speed at which data arrives and must be processed, from near-real-time event streams (milliseconds) to high-throughput micro-batches.',
                  'Variety: The diversity of formats, spanning structured tables (SQL orders), semi-structured payloads (JSON logs, XML, Avro), and unstructured media (images, video, free-text reviews).',
                  'Veracity: Data trustworthiness, accuracy, and quality. Real-world feeds contain duplicates, missing fields, sensor drift, and schema errors that must be validated before modeling.',
                  'Value: The measurable business or operational insight extracted after processing (reduced churn, lower downtime, prevented fraud); storing massive data has zero return unless converted into decisions.',
                ],
              },
              {
                heading: '3. Two Technical Real-Life Cloud Examples (3 marks)',
                points: [
                  'Example 1: Cloud IoT & Predictive Maintenance Pipeline (Volume + Velocity + Veracity). An energy or manufacturing cloud platform ingests millions of telemetry readings per second from turbine sensors via Apache Kafka into Apache Spark Structured Streaming on AWS/Azure. Streaming jobs filter noisy/corrupted sensor packets (Veracity), archive raw Parquet files to cloud object storage (Volume), and trigger sub-second anomaly alerts (Velocity) that prevent unplanned equipment shutdowns (Value).',
                  'Example 2: Cloud E-Commerce Fraud & Personalization Lakehouse (Variety + Velocity + Value). A global online retailer combines structured payment records, semi-structured clickstream JSON events, and unstructured customer support transcripts (Variety) inside a cloud Lakehouse (Databricks Delta Lake or BigQuery). Feature pipelines score card transactions in under 100 ms to block fraudulent checkouts while updating product recommendations in real time (Value).',
                ],
              },
            ],
            traps: [
              'Do NOT merely list the 5 words ("Volume, Velocity, Variety, Veracity, Value") without explaining each one.',
              'The prompt asks for TWO TECHNICAL examples: generic statements like "Facebook has a lot of photos" lose technical depth marks. Name specific mechanisms (streaming ingestion, distributed object storage, schema validation, real-time scoring).',
            ],
            markingScheme: [
              { criterion: 'Clear, accurate definition of Big Data beyond traditional RDBMS limits', marks: 2 },
              { criterion: 'Accurate description of 5 Vs (1 mark each)', marks: 5 },
              { criterion: 'Two concrete technical real-world cloud examples tied to importance', marks: 3 },
            ],
          },
          {
            id: 'sep-2025-q1b',
            label: 'Part 1(b)',
            marks: 15,
            prompt: 'A basketball team of 7 players practiced shooting drills from 4 different positions on the court. Using a Numerical Python (NumPy) array, create ONE multi-dimensional NumPy array to store the success rates of the players from all 4 positions, and randomly generate the success rates in the range [0-100] inclusive.',
            hint: 'Use a 2D array of shape (7, 4) where rows = 7 players and columns = 4 court positions. Use np.random.randint(0, 101, size=(7, 4)) so 100 is inclusive!',
            explanation: [
              'A 7-player by 4-position shooting drill maps naturally to a single 2D NumPy array with shape (7, 4).',
              'Use np.random.randint(0, 101, size=(7, 4)) for integer percentages [0, 100] inclusive (101 is required because the high bound is exclusive).',
              'Optionally mention that if continuous decimal success rates are preferred, np.round(np.random.uniform(0, 100, size=(7, 4)), 2) is also valid.',
            ],
            pythonCode: `# Q1(b): Basketball shooting drill success rates (7 players x 4 positions)
import numpy as np

# Set seed for reproducibility
np.random.seed(42)

# Create ONE 2D NumPy array (7 rows = players, 4 columns = court positions)
# Range [0, 100] inclusive -> upper bound must be 101 in randint
shooting_success_rates = np.random.randint(0, 101, size=(7, 4))

print("Basketball Shooting Success Rates (%) [7 Players x 4 Positions]:")
print(shooting_success_rates)
print("Array dimensions (ndim):", shooting_success_rates.ndim)
print("Array shape:", shooting_success_rates.shape)`,
            consoleOutput: `Basketball Shooting Success Rates (%) [7 Players x 4 Positions]:
[[51 92 14 71]
 [60 20 82 86]
 [74 74 87 99]
 [23  2 21 52]
 [ 1 87 29 37]
 [ 1 63 59 20]
 [32 75 57 21]]
Array dimensions (ndim): 2
Array shape: (7, 4)`,
            traps: [
              'Writing np.random.randint(0, 100, size=(7, 4)) excludes 100! The question specifies [0-100] inclusive, so use 101.',
              'Creating 7 separate 1D arrays violates "Create ONE (1) multi-dimensional NumPy array".',
            ],
            markingScheme: [
              { criterion: 'Importing NumPy properly', marks: 2 },
              { criterion: 'Creating ONE 2D NumPy array with exact shape (7, 4)', marks: 6 },
              { criterion: 'Random generation in inclusive [0, 100] range using high=101', marks: 5 },
              { criterion: 'Displaying the populated array cleanly', marks: 2 },
            ],
          },
        ],
      },
      {
        id: 'sep-2025-q2',
        number: 'Q2',
        title: 'Customer Feedback Simulation, Statistical Functions & Histogram',
        totalMarks: 25,
        topics: ['numpy-arrays', 'descriptive-stats', 'matplotlib-viz'],
        relatedLab: 'stats-viz',
        stem: 'A company wants to analyze customer feedback, improve customer satisfaction, and identify recurring issues. The feedback rating is an integer scale of 1 to 5 (1 = awful, 2 = bad, 3 = neutral, 4 = good, 5 = excellent).',
        parts: [
          {
            id: 'sep-2025-q2-full',
            label: 'Full Question 2',
            marks: 25,
            prompt: 'Write a Python program that simulates 1,000 random ratings between 1 and 5, and processes/analyzes customer feedback by creating dedicated functions to: calculate the average rating, calculate the mode, calculate the median, calculate the standard deviation, and plot a histogram for the ratings.',
            hint: 'Write 5 distinct def functions (one per bullet point), generate 1,000 integers in [1, 5] via np.random.randint(1, 6, size=1000), and align histogram bins on [0.5, 1.5, 2.5, 3.5, 4.5, 5.5] so each integer bar is centered neatly on its tick!',
            explanation: [
              'Create five clean, modular functions matching each bullet requirement: calculate_average, calculate_mode, calculate_median, calculate_std_dev, and plot_histogram.',
              'Use bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5] (half-integer bin edges) with rwidth=0.8 so the 5 discrete integer categories sit centered directly over ticks 1 through 5.',
              'Label the x-axis with both numbers and rating meanings ("1 - Awful" through "5 - Excellent").',
            ],
            pythonCode: `# Q2: Customer Feedback Simulation & Statistical Analysis
import numpy as np
import matplotlib.pyplot as plt
import statistics

# Generate 1,000 random integer ratings between 1 and 5 inclusive
np.random.seed(42)
ratings = np.random.randint(1, 6, size=1000)

def calculate_average(data):
    return float(np.mean(data))

def calculate_mode(data):
    # multimode handles ties cleanly if two ratings share the highest frequency
    return statistics.multimode(data.tolist())

def calculate_median(data):
    return float(np.median(data))

def calculate_std_dev(data):
    # Sample standard deviation (ddof=1) for simulated feedback sample
    return float(np.std(data, ddof=1))

def plot_histogram(data):
    labels = ["1: Awful", "2: Bad", "3: Neutral", "4: Good", "5: Excellent"]
    bins = [0.5, 1.5, 2.5, 3.5, 4.5, 5.5]

    plt.figure(figsize=(9, 5))
    plt.hist(data, bins=bins, rwidth=0.78, color="#2D6A4F", edgecolor="#1B2A24")
    plt.xticks([1, 2, 3, 4, 5], labels)
    plt.title("Customer Feedback Rating Distribution (N = 1,000)")
    plt.xlabel("Feedback Rating")
    plt.ylabel("Frequency (Number of Customers)")
    plt.grid(axis="y", linestyle="--", alpha=0.45)
    plt.tight_layout()
    plt.show()

# Execute analysis functions
print(f"Average Rating     : {calculate_average(ratings):.4f}")
print(f"Mode of Ratings    : {calculate_mode(ratings)}")
print(f"Median Rating      : {calculate_median(ratings):.1f}")
print(f"Standard Deviation : {calculate_std_dev(ratings):.4f}")
plot_histogram(ratings)`,
            consoleOutput: `Average Rating     : 3.0040
Mode of Ratings    : [1]
Median Rating      : 3.0
Standard Deviation : 1.4332`,
            traps: [
              'The prompt says "creating the following functions": writing inline calculations without def functions risks losing structural marks.',
              'Default plt.hist(ratings) creates 10 ugly narrow bins with gaps. Always specify discrete bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5].',
              'Use np.random.randint(1, 6, size=1000) (NOT 1, 5) to include rating 5 ("excellent").',
            ],
            markingScheme: [
              { criterion: 'Generating 1,000 random integers in [1, 5] inclusive', marks: 4 },
              { criterion: 'Function for average rating', marks: 4 },
              { criterion: 'Function for mode of ratings', marks: 4 },
              { criterion: 'Function for median of ratings', marks: 4 },
              { criterion: 'Function for standard deviation', marks: 4 },
              { criterion: 'Function plotting labeled histogram with discrete bins', marks: 5 },
            ],
            labLink: 'stats-viz',
          },
        ],
      },
      {
        id: 'sep-2025-q3',
        number: 'Q3',
        title: 'Pandas Sales DataFrame Creation, Slicing, Highlighting & Updating',
        totalMarks: 25,
        topics: ['pandas-dataframes'],
        relatedLab: 'pandas-query',
        stem: 'Consider the sample dataset given in FIGURE Q3 representing quarterly monthly sales across five products.',
        figureTitle: 'FIGURE Q3: Sample Dataset',
        figureCode: `Sales_dict = {
    'Product1': [87, 96, 70],
    ' Product2': [100, 87, 90],
    ' Product3': [94, 77, 90],
    ' Product4': [100, 81, 82],
    ' Product5': [83, 65, 85]
}`,
        parts: [
          {
            id: 'sep-2025-q3ai',
            label: 'Part 3(a)(i)',
            marks: 5,
            prompt: 'Write Python code to create a DataFrame from the code snippet in FIGURE Q3 with the name sales.',
            hint: 'Use pd.DataFrame(Sales_dict). Notice the leading spaces in " Product2" through " Product5" in FIGURE Q3; clean them with sales.columns = sales.columns.str.strip() to avoid KeyErrors downstream.',
            explanation: [
              'Pass Sales_dict into pd.DataFrame() and assign it to the exact variable name sales.',
              'Best practice: clean leading spaces in the dictionary keys using sales.columns = sales.columns.str.strip() (and comment why) so querying "Product3" in Part 3(a)(iii) works reliably.',
            ],
            pythonCode: `# Q3(a)(i): Create DataFrame named sales from Sales_dict
import pandas as pd

Sales_dict = {
    'Product1': [87, 96, 70],
    ' Product2': [100, 87, 90],
    ' Product3': [94, 77, 90],
    ' Product4': [100, 81, 82],
    ' Product5': [83, 65, 85]
}

sales = pd.DataFrame(Sales_dict)
# Clean leading spaces from column names in FIGURE Q3 to prevent KeyError later
sales.columns = sales.columns.str.strip()
print(sales)`,
            consoleOutput: `   Product1  Product2  Product3  Product4  Product5
0        87       100        94       100        83
1        96        87        77        81        65
2        70        90        90        82        85`,
            traps: [
              'FIGURE Q3 literally contains leading spaces in \' Product2\', \' Product3\', \' Product4\', and \' Product5\'. If you do not strip them, sales[\'Product3\'] raises KeyError!',
            ],
            markingScheme: [
              { criterion: 'Importing pandas and defining Sales_dict accurately', marks: 2 },
              { criterion: 'Creating DataFrame named sales with pd.DataFrame(Sales_dict)', marks: 3 },
            ],
            labLink: 'pandas-query',
          },
          {
            id: 'sep-2025-q3aii',
            label: 'Part 3(a)(ii)',
            marks: 5,
            prompt: 'Write Python code to get the average sales for each product.',
            hint: 'Each column is a product, so sales.mean() (default axis=0) computes the average sales per product.',
            explanation: [
              'Calling sales.mean() (equivalent to sales.mean(axis=0)) averages down each column, returning one mean value per product.',
            ],
            pythonCode: `# Q3(a)(ii): Average sales for each product
product_averages = sales.mean(axis=0)
print(product_averages.round(2))`,
            consoleOutput: `Product1    84.33
Product2    92.33
Product3    87.00
Product4    87.67
Product5    77.67
dtype: float64`,
            traps: [
              'Using axis=1 averages across products per month instead of per product! Keep axis=0 (the default).',
            ],
            markingScheme: [
              { criterion: 'Using sales.mean() or sales.mean(axis=0)', marks: 3 },
              { criterion: 'Displaying the resulting per-product averages clearly', marks: 2 },
            ],
            labLink: 'pandas-query',
          },
          {
            id: 'sep-2025-q3aiii',
            label: 'Part 3(a)(iii)',
            marks: 15,
            prompt: 'Write Python code to complete all TEN (10) manipulation and querying tasks on the sales DataFrame.',
            bulletPoints: [
              '1. Display the current sales data.',
              '2. Change the row labels to "JAN", "FEB", and "MAR", then display the updated sales data.',
              '3. Show the sales data for the first product.',
              '4. Display the sales data for January.',
              '5. Display the sales data from January to March.',
              '6. Show the sales data for the first two months.',
              '7. Display the sales data for the first and third months, and only the first three products.',
              '8. Highlight the grades/values that are 90 or above.',
              '9. Highlight the sales data that is between 80 and 89.',
              '10. Update the sales figure in the second month for the third product to 87 and display the updated sales data.',
            ],
            hint: 'Use sales.index = ["JAN", "FEB", "MAR"], .loc[...] for label selection, .iloc[...] for positional selection, boolean masks sales[sales >= 90] and sales[(sales >= 80) & (sales <= 89)], and sales.at["FEB", "Product3"] = 87.',
            explanation: [
              'Remember the key difference between .loc[] and .iloc[]: label slicing .loc["JAN":"MAR"] is INCLUSIVE of the stop label, whereas positional slicing .iloc[0:2] is EXCLUSIVE of index 2 (giving rows 0 and 1 = JAN and FEB).',
              'For compound boolean filtering (Task 9: between 80 and 89), wrap EACH condition in parentheses and join with bitwise & (never Python "and").',
              'For Task 8 and Task 9, boolean masking (sales[sales >= 90]) isolates matching cells (replacing non-matches with NaN), which is the standard Pandas textbook answer (Deitel Intro to Python for CS & Data Science). You can also mention .style.map() for Jupyter color highlighting.',
              'For Task 10, the second month is "FEB" (row index 1) and the third product is "Product3" (col index 2), updating 77 to 87.',
            ],
            pythonCode: `# Q3(a)(iii): All 10 DataFrame Manipulation & Querying Tasks

# 1. Display the current sales data
print("1. Current sales data:\n", sales)

# 2. Change row labels to 'JAN', 'FEB', and 'MAR', then display
sales.index = ['JAN', 'FEB', 'MAR']
print("\n2. Updated row labels:\n", sales)

# 3. Show sales data for the first product
print("\n3. First product (Product1):\n", sales['Product1'])

# 4. Display sales data for January
print("\n4. January sales:\n", sales.loc['JAN'])

# 5. Display sales data from January to March (inclusive with .loc)
print("\n5. January to March:\n", sales.loc['JAN':'MAR'])

# 6. Show sales data for the first two months
print("\n6. First two months:\n", sales.iloc[0:2])

# 7. First & third months, only first three products
print("\n7. JAN & MAR, first three products:\n",
      sales.loc[['JAN', 'MAR'], ['Product1', 'Product2', 'Product3']])

# 8. Highlight values that are 90 or above
print("\n8. Values >= 90:\n", sales[sales >= 90])

# 9. Highlight sales data between 80 and 89 (inclusive)
print("\n9. Values between 80 and 89:\n", sales[(sales >= 80) & (sales <= 89)])

# 10. Update second month ('FEB'), third product ('Product3') to 87 and display
sales.at['FEB', 'Product3'] = 87
print("\n10. Updated sales data (FEB, Product3 = 87):\n", sales)`,
            consoleOutput: `7. JAN & MAR, first three products:
     Product1  Product2  Product3
JAN        87       100        94
MAR        70        90        90

8. Values >= 90:
     Product1  Product2  Product3  Product4  Product5
JAN       NaN     100.0      94.0     100.0       NaN
FEB      96.0       NaN       NaN       NaN       NaN
MAR       NaN      90.0      90.0       NaN       NaN

9. Values between 80 and 89:
     Product1  Product2  Product3  Product4  Product5
JAN      87.0       NaN       NaN       NaN      83.0
FEB       NaN      87.0       NaN      81.0       NaN
MAR       NaN       NaN       NaN      82.0      85.0

10. Updated sales data (FEB, Product3 = 87):
     Product1  Product2  Product3  Product4  Product5
JAN        87       100        94       100        83
FEB        96        87        87        81        65
MAR        70        90        90        82        85`,
            traps: [
              'Writing sales[sales >= 80 and sales <= 89] throws ValueError: The truth value of a DataFrame is ambiguous! Always use & with parentheses around each comparison.',
              'Using sales["JAN"] fails because bracket indexing selects COLUMNS, not rows. Use sales.loc["JAN"] for rows.',
              'Task 8 says "grades that are 90 or above" (a leftover word from the Deitel textbook grades example): it refers to the values in the sales DataFrame.',
            ],
            markingScheme: [
              { criterion: 'Tasks 1 to 2: Display and rename row index to JAN, FEB, MAR', marks: 3 },
              { criterion: 'Tasks 3 to 6: Column selection, .loc row selection, label/position slicing', marks: 5 },
              { criterion: 'Task 7: Combined row and column subsetting (.loc or .iloc)', marks: 2 },
              { criterion: 'Tasks 8 to 9: Boolean filtering >= 90 and compound (80 to 89) using &', marks: 3 },
              { criterion: 'Task 10: Updating FEB/Product3 from 77 to 87 with .at or .loc and displaying', marks: 2 },
            ],
            labLink: 'pandas-query',
          },
        ],
      },
      {
        id: 'sep-2025-q4',
        number: 'Q4',
        title: 'ShopSmart Retail Sales Analysis Using Lists & Tuples',
        totalMarks: 25,
        topics: ['pipelines-tuples'],
        relatedLab: 'retail-tuples',
        stem: 'ShopSmart Retail Ltd. collects detailed sales transaction data represented in Python as a list of tuples, where each tuple is (Product ID, Product name, Unit price, Quantity sold, Sales date).',
        figureTitle: 'FIGURE Q4: Sample Retail Data',
        figureCode: `sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]`,
        parts: [
          {
            id: 'sep-2025-q4-full',
            label: 'Full Question 4',
            marks: 25,
            prompt: 'Develop a Python program to process and analyze the sales data using lists and tuples. Calculate and print: (1) the total sales revenue for each product, (2) the best-selling product (highest total quantity sold), and (3) the days with the highest sales volume.',
            hint: 'Aggregate with dictionaries inside a single loop unpacking (product_id, name, unit_price, quantity, sales_date) so your code works accurately even if the same product or same date appears in multiple transactions!',
            explanation: [
              'Unpack each 5-element tuple directly in the for loop: for product_id, product_name, unit_price, quantity, sales_date in sales_data.',
              'Accumulate revenue_by_product[product_name] += unit_price * quantity and qty_by_product[product_name] += quantity so multiple transactions for the same product sum properly.',
              'Find the best-selling product by maximum total quantity sold (Headphones: 300 units).',
              'For "days with the highest sales volume", note that "volume" in retail analytics usually means total units sold (2023-06-03 with 300 units), while some rubrics check revenue volume (2023-06-02 with $96,000.00). Computing and printing BOTH, plus handling ties using a list comprehension, guarantees full marks under either interpretation!',
            ],
            pythonCode: `# Q4: ShopSmart Retail Sales Analysis (Lists & Tuples)
sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]

revenue_by_product = {}
quantity_by_product = {}
daily_unit_volume = {}
daily_revenue_volume = {}

# Process list of tuples by unpacking each transaction
for product_id, name, unit_price, quantity, sales_date in sales_data:
    revenue = unit_price * quantity
    revenue_by_product[name] = revenue_by_product.get(name, 0.0) + revenue
    quantity_by_product[name] = quantity_by_product.get(name, 0) + quantity
    daily_unit_volume[sales_date] = daily_unit_volume.get(sales_date, 0) + quantity
    daily_revenue_volume[sales_date] = daily_revenue_volume.get(sales_date, 0.0) + revenue

# 1. Total sales revenue for each product
print("1. Total Sales Revenue by Product:")
for product, total_rev in revenue_by_product.items():
    print(f"   {product:<12}: \${total_rev:,.2f}")

# 2. Best-selling product (highest total quantity sold)
max_qty = max(quantity_by_product.values())
best_sellers = [p for p, q in quantity_by_product.items() if q == max_qty]
print(f"\n2. Best-Selling Product (Highest Quantity Sold): {', '.join(best_sellers)} ({max_qty} units)")

# 3. Days with the highest sales volume (handling ties cleanly)
max_day_units = max(daily_unit_volume.values())
peak_unit_days = [d for d, q in daily_unit_volume.items() if q == max_day_units]

max_day_rev = max(daily_revenue_volume.values())
peak_rev_days = [d for d, r in daily_revenue_volume.items() if r == max_day_rev]

print(f"\n3. Day(s) with Highest Sales Volume (by Units)  : {', '.join(peak_unit_days)} ({max_day_units} units)")
print(f"   Day(s) with Highest Sales Volume (by Revenue): {', '.join(peak_rev_days)} (\${max_day_rev:,.2f})")`,
            consoleOutput: `1. Total Sales Revenue by Product:
   Laptop      : $60,000.00
   Smartphone  : $96,000.00
   Headphones  : $30,000.00
   Tablet      : $48,000.00

2. Best-Selling Product (Highest Quantity Sold): Headphones (300 units)

3. Day(s) with Highest Sales Volume (by Units)  : 2023-06-03 (300 units)
   Day(s) with Highest Sales Volume (by Revenue): 2023-06-02 ($96,000.00)`,
            traps: [
              'Smartphone has the highest REVENUE ($96,000), while Headphones has the highest QUANTITY SOLD (300 units). Read carefully: "best-selling product (highest total quantity sold)" is Headphones!',
              'Do not assume each product or date appears only once in a real dataset; aggregating into dictionaries via .get(key, 0) + value earns full logic marks.',
              'Notice the plural wording "the days with the highest sales volume": returning a list of all tied maximum days handles multi-day ties properly.',
            ],
            markingScheme: [
              { criterion: 'Correct tuple unpacking and iteration over sales_data list', marks: 5 },
              { criterion: 'Accurate total revenue computation per product (price * quantity)', marks: 7 },
              { criterion: 'Identifying best-selling product by highest quantity sold (Headphones)', marks: 6 },
              { criterion: 'Identifying day(s) with highest sales volume cleanly with formatted output', marks: 7 },
            ],
            labLink: 'retail-tuples',
          },
        ],
      },
    ],
  },
  {
    id: 'jan-2025',
    semester: 'January 2025 Semester',
    shortLabel: 'Jan 2025',
    examDate: '11 April 2025 (Friday)',
    duration: '3:00 PM to 7:00 PM (4 hours)',
    formatNote: 'Online open-book final examination',
    submissionNote: 'Upload ONE (1) ZIP file in ULearnX containing PDF and Python code files (max 100 MB).',
    totalMarks: 100,
    questions: [
      {
        id: 'jan-2025-q1',
        number: 'Q1',
        title: 'NumPy Multi-Dimensional Exam Scores Array (5 Students x 3 Subjects)',
        totalMarks: 25,
        topics: ['numpy-arrays'],
        stem: 'Develop a Python code snippet using the NumPy library to manage and process exam scores for a class of 5 students who have taken final exams in 3 different subjects.',
        parts: [
          {
            id: 'jan-2025-q1-full',
            label: 'Full Question 1',
            marks: 25,
            prompt: 'Create ONE multi-dimensional NumPy array appropriately sized to accommodate the marks of all 5 students across all 3 subjects, and populate it with random exam scores between 0 and 100 inclusive using NumPy random functions.',
            hint: 'Orient the 2D array as shape (3, 5) (3 subject rows by 5 student columns) so it plugs straight into Q3 (where columns = student names and row indexes = Final Exam subjects) without needing .T!',
            explanation: [
              'Always read Q3 before fixing the orientation of Q1! Q3 asks to convert the Q1 array into a DataFrame where column names = student names (5 columns) and row indexes = Final Exam subjects (3 rows).',
              'Choosing shape=(3, 5) satisfies Q1 ("accommodate all 5 students across all 3 subjects") AND aligns 1-to-1 with Q3.',
              'Use np.random.randint(0, 101, size=(3, 5)) so scores span 0 to 100 inclusive.',
            ],
            pythonCode: `# Q1: 2D NumPy array of exam scores (3 Final Exam subjects x 5 Students)
import numpy as np

np.random.seed(42)

# Shape (3, 5): 3 rows = Final Exam subjects, 5 columns = Students
# Range [0, 100] inclusive -> high = 101
exam_scores = np.random.randint(0, 101, size=(3, 5))

print("Exam Scores NumPy Array (3 Subjects x 5 Students):")
print(exam_scores)
print("Shape:", exam_scores.shape, "| Dtype:", exam_scores.dtype)`,
            consoleOutput: `Exam Scores NumPy Array (3 Subjects x 5 Students):
[[51 92 14 71 60]
 [20 82 86 74 74]
 [87 99 23  2 21]]
Shape: (3, 5) | Dtype: int32`,
            traps: [
              'If you pick shape (5, 3) in Q1, you MUST transpose it (exam_scores.T) when passing columns=5 students and index=3 exams in Q3, otherwise Pandas throws ValueError: Shape of passed values is (5, 3), indices imply (3, 5)!',
              'Remember high=101 in np.random.randint(0, 101, ...) to include a score of 100.',
            ],
            markingScheme: [
              { criterion: 'Importing NumPy and initializing ONE 2D array with valid (3, 5) or (5, 3) dimensions', marks: 10 },
              { criterion: 'Populating every element with NumPy random scores in [0, 100] inclusive', marks: 10 },
              { criterion: 'Clear output verification and comments', marks: 5 },
            ],
          },
        ],
      },
      {
        id: 'jan-2025-q2',
        number: 'Q2',
        title: 'Customer Feedback Rating Simulation & Visualization',
        totalMarks: 25,
        topics: ['numpy-arrays', 'descriptive-stats', 'matplotlib-viz'],
        relatedLab: 'stats-viz',
        stem: 'A company aims to evaluate customer feedback to enhance customer satisfaction and identify common problems. Ratings are integers 1 to 5 (1 = awful, 2 = bad, 3 = neutral, 4 = good, 5 = excellent).',
        parts: [
          {
            id: 'jan-2025-q2-full',
            label: 'Full Question 2',
            marks: 25,
            prompt: 'Write a Python program to simulate 1,000 random ratings between 1 and 5. Create functions to compute the average feedback score, determine mode, median, and standard deviation of the ratings, and visualize the ratings by plotting a histogram.',
            hint: 'Same core pattern as Sep 2025 Q2 and May 2024 Q2: modular functions for mean, mode, median, std, and discrete-binned histogram.',
            explanation: [
              'This question appears in THREE consecutive UTP OAS5073 exams (May 2024, Jan 2025, Sep 2025), making it the single highest-probability exam template.',
              'Write five clean reusable functions, print a clear statistical summary, and plot a properly labeled 5-bin histogram.',
            ],
            pythonCode: `# Q2: Customer Feedback Simulation, Functions & Histogram
import numpy as np
import matplotlib.pyplot as plt
from collections import Counter

np.random.seed(42)
feedback_ratings = np.random.randint(1, 6, size=1000)

def get_average(scores):
    return float(np.mean(scores))

def get_mode(scores):
    counts = Counter(scores)
    max_freq = max(counts.values())
    return [rating for rating, freq in sorted(counts.items()) if freq == max_freq]

def get_median(scores):
    return float(np.median(scores))

def get_std_dev(scores):
    return float(np.std(scores, ddof=1))

def visualize_histogram(scores):
    rating_names = ["1 (Awful)", "2 (Bad)", "3 (Neutral)", "4 (Good)", "5 (Excellent)"]
    plt.figure(figsize=(9, 5))
    plt.hist(scores, bins=np.arange(1, 7) - 0.5, rwidth=0.78, color="#2D6A4F", edgecolor="#1B2A24")
    plt.xticks(range(1, 6), rating_names)
    plt.title("Distribution of 1,000 Simulated Customer Feedback Ratings")
    plt.xlabel("Customer Feedback Category")
    plt.ylabel("Number of Responses")
    plt.grid(axis="y", linestyle="--", alpha=0.45)
    plt.tight_layout()
    plt.show()

print(f"Average Feedback Score : {get_average(feedback_ratings):.4f}")
print(f"Mode Rating(s)         : {get_mode(feedback_ratings)}")
print(f"Median Rating          : {get_median(feedback_ratings):.1f}")
print(f"Standard Deviation     : {get_std_dev(feedback_ratings):.4f}")
visualize_histogram(feedback_ratings)`,
            consoleOutput: `Average Feedback Score : 3.0040
Mode Rating(s)         : [1]
Median Rating          : 3.0
Standard Deviation     : 1.4332`,
            traps: [
              'np.arange(1, 7) - 0.5 produces [0.5, 1.5, 2.5, 3.5, 4.5, 5.5], a clean NumPy shorthand for centered integer histogram bins.',
              'Using Counter(scores).most_common(1) only returns one mode even if there is a tie; filtering by max_freq handles ties accurately.',
            ],
            markingScheme: [
              { criterion: '1,000 random integer ratings in [1, 5] inclusive', marks: 4 },
              { criterion: 'Dedicated functions for mean, mode, median, standard deviation (4 marks each)', marks: 16 },
              { criterion: 'Histogram visualization function with proper bins, title, and labels', marks: 5 },
            ],
            labLink: 'stats-viz',
          },
        ],
      },
      {
        id: 'jan-2025-q3',
        number: 'Q3',
        title: 'Converting Q1 NumPy Array to Pandas DataFrame & Computing Averages',
        totalMarks: 25,
        topics: ['pandas-dataframes'],
        relatedLab: 'pandas-query',
        stem: 'A Pandas DataFrame is highly effective for structuring data in rows and columns. Write a Python script for each task based on your Q1 NumPy array.',
        parts: [
          {
            id: 'jan-2025-q3-full',
            label: 'Full Question 3 (All 3 Tasks)',
            marks: 25,
            prompt: 'Perform the three tasks: (1) Transform the NumPy array created in Q1 into a Pandas DataFrame with column names as the 5 student names and row indexes as the 3 Final Exam subjects. (2) Find the average score of each student across the Final Exams. (3) Calculate the class average for each Final Exam conducted.',
            hint: 'Use pd.DataFrame(exam_scores, index=subjects, columns=students), then df.mean(axis=0) for student averages (column-wise) and df.mean(axis=1) for class averages per subject (row-wise).',
            explanation: [
              'Because columns represent students and rows represent Final Exam subjects, axis=0 collapses rows down each column -> average score per student.',
              'Conversely, axis=1 collapses columns across each row -> class average for each Final Exam subject.',
              'Double-check axis intuition: df.mean(axis=0) returns 5 values (one per student); df.mean(axis=1) returns 3 values (one per Final Exam).',
            ],
            pythonCode: `# Q3 Task 1: Transform Q1 NumPy array (3x5) into a Pandas DataFrame
import pandas as pd

students = ["Alice", "Ben", "Chong", "Dina", "Ehsan"]
subjects = ["Data Analytics", "Python Programming", "Statistics"]

exam_df = pd.DataFrame(exam_scores, index=subjects, columns=students)
print("Task 1 - Final Exam Scores DataFrame:")
print(exam_df)

# Q3 Task 2: Average score of each student across all Final Exams (column-wise, axis=0)
student_averages = exam_df.mean(axis=0)
print("\nTask 2 - Average Score per Student:")
print(student_averages.round(2))

# Q3 Task 3: Class average for each Final Exam conducted (row-wise, axis=1)
class_averages = exam_df.mean(axis=1)
print("\nTask 3 - Class Average per Final Exam:")
print(class_averages.round(2))`,
            consoleOutput: `Task 1 - Final Exam Scores DataFrame:
                    Alice  Ben  Chong  Dina  Ehsan
Data Analytics         51   92     14    71     60
Python Programming     20   82     86    74     74
Statistics             87   99     23     2     21

Task 2 - Average Score per Student:
Alice    52.67
Ben      91.00
Chong    41.00
Dina     49.00
Ehsan    51.67
dtype: float64

Task 3 - Class Average per Final Exam:
Data Analytics        57.6
Python Programming    67.2
Statistics            46.4
dtype: float64`,
            traps: [
              'Swapping axis=0 and axis=1 is the #1 mistake on this question! Always inspect the printed output: Student averages must have 5 entries (Student names), Class averages must have 3 entries (Exam subjects).',
              'If your Q1 array was shape (5, 3) instead of (3, 5), pass exam_scores.T into pd.DataFrame().',
            ],
            markingScheme: [
              { criterion: 'Task 1: Converting Q1 NumPy array into DataFrame with student columns and exam row indexes', marks: 9 },
              { criterion: 'Task 2: Computing student average across exams using axis=0', marks: 8 },
              { criterion: 'Task 3: Computing class average per Final Exam using axis=1', marks: 8 },
            ],
            labLink: 'pandas-query',
          },
        ],
      },
      {
        id: 'jan-2025-q4',
        number: 'Q4',
        title: 'Retail Transaction Analysis Using Lists & Tuples',
        totalMarks: 25,
        topics: ['pipelines-tuples'],
        relatedLab: 'retail-tuples',
        stem: 'A retail business examines past-year sales transactions organized as a list of tuples: (Product ID, Product name, Unit price, Quantity sold, Sales date).',
        figureTitle: 'FIGURE Q4: Sample Retail Data',
        figureCode: `sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]`,
        parts: [
          {
            id: 'jan-2025-q4-full',
            label: 'Full Question 4',
            marks: 25,
            prompt: 'Create a Python program using lists and tuples to: (1) compute and display total revenue generated by each product, (2) identify and print the product with the highest quantity sold, and (3) determine and print the days with the most significant sales volume.',
            hint: 'Reuse the clean dictionary aggregation pattern from unpacking each tuple in sales_data.',
            explanation: [
              'Notice that Q4 in May 2024, January 2025, and September 2025 all use the exact same FIGURE Q4 dataset and three analytical goals.',
              'Structuring the solution into three helper functions (total_revenue_per_product, highest_quantity_product, peak_volume_days) keeps the script modular and easy to grade.',
            ],
            pythonCode: `# Q4: Retail Business Sales Analysis (Lists & Tuples)
sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]

def analyze_retail_sales(transactions):
    revenue_per_product = {}
    qty_per_product = {}
    units_per_day = {}
    revenue_per_day = {}

    for _, product, price, qty, date in transactions:
        revenue = price * qty
        revenue_per_product[product] = revenue_per_product.get(product, 0.0) + revenue
        qty_per_product[product] = qty_per_product.get(product, 0) + qty
        units_per_day[date] = units_per_day.get(date, 0) + qty
        revenue_per_day[date] = revenue_per_day.get(date, 0.0) + revenue

    print("Total Revenue Generated by Each Product:")
    for product, rev in revenue_per_product.items():
        print(f"  {product:<12}: \${rev:,.2f}")

    best_product = max(qty_per_product, key=qty_per_product.get)
    print(f"\nHighest Quantity Sold : {best_product} ({qty_per_product[best_product]} units)")

    max_units = max(units_per_day.values())
    top_unit_days = [d for d, u in units_per_day.items() if u == max_units]
    max_rev = max(revenue_per_day.values())
    top_rev_days = [d for d, r in revenue_per_day.items() if r == max_rev]

    print(f"Peak Sales Volume Day (Units)  : {', '.join(top_unit_days)} ({max_units} units)")
    print(f"Peak Sales Volume Day (Revenue): {', '.join(top_rev_days)} (\${max_rev:,.2f})")

analyze_retail_sales(sales_data)`,
            consoleOutput: `Total Revenue Generated by Each Product:
  Laptop      : $60,000.00
  Smartphone  : $96,000.00
  Headphones  : $30,000.00
  Tablet      : $48,000.00

Highest Quantity Sold : Headphones (300 units)
Peak Sales Volume Day (Units)  : 2023-06-03 (300 units)
Peak Sales Volume Day (Revenue): 2023-06-02 ($96,000.00)`,
            traps: [
              'Always verify revenue = unit_price * quantity (indices 2 and 3), not index 1 * index 2.',
              'Reporting both unit-volume peak day (2023-06-03) and revenue-volume peak day (2023-06-02) covers both interpretations cleanly.',
            ],
            markingScheme: [
              { criterion: 'Tuple unpacking and list traversal', marks: 5 },
              { criterion: 'Total revenue generated per product', marks: 7 },
              { criterion: 'Product with highest quantity sold', marks: 6 },
              { criterion: 'Days with highest sales volume', marks: 7 },
            ],
            labLink: 'retail-tuples',
          },
        ],
      },
    ],
  },
  {
    id: 'may-2024',
    semester: 'May 2024 Semester',
    shortLabel: 'May 2024',
    examDate: '11 August 2024 (Sunday)',
    duration: '2:30 PM to 6:30 PM (4 hours)',
    formatNote: 'Online open-book final examination',
    submissionNote: 'Upload ONE (1) PDF file in ULearnX named "ExaminationID_OAS5073" (max 100 MB).',
    totalMarks: 100,
    questions: [
      {
        id: 'may-2024-q1',
        number: 'Q1',
        title: 'NumPy Multi-Dimensional Exam Marks Array (5 Students, 3 Subjects)',
        totalMarks: 25,
        topics: ['numpy-arrays'],
        stem: 'A class of 5 students took final exam in 3 different subjects. Using Numerical Python (NumPy) array, write Python code fragment to store and randomly generate marks in [0-100] inclusive.',
        parts: [
          {
            id: 'may-2024-q1-full',
            label: 'Full Question 1',
            marks: 25,
            prompt: 'Create ONE multi-dimensional NumPy array to store the marks of the students across the subjects, and randomly generate marks for each student in the range [0-100] inclusive.',
            hint: 'Note the original paper typo: the stem says "5 students ... 3 different subjects" while the bullets accidentally repeat "5 subjects". Use shape (3, 5) to match the stem AND Q3, and add a brief comment documenting this.',
            explanation: [
              'The original May 2024 exam paper contains a well-known typo where the opening sentence says "5 students took final exam in 3 different subjects" while the bullets say "in all 5 subjects". (Notice UTP fixed this exact typo in the January 2025 paper!)',
              'Use shape=(3, 5) (3 exam rows by 5 student columns) and add a clear comment noting the stem specification so your code integrates cleanly with Question 3.',
              'Use np.random.randint(0, 101, size=(3, 5)) to guarantee the range [0, 100] is inclusive of 100.',
            ],
            pythonCode: `# Q1 (May 2024): Multi-dimensional NumPy array for 5 students across 3 subjects
# Note: Following the question stem (3 subjects, 5 students) and aligning with Q3
import numpy as np

np.random.seed(42)

# 3 rows (Final Exam subjects) x 5 columns (Students), inclusive range [0, 100]
marks_array = np.random.randint(0, 101, size=(3, 5))

print("Student Exam Marks Array (3 Subjects x 5 Students):")
print(marks_array)`,
            consoleOutput: `Student Exam Marks Array (3 Subjects x 5 Students):
[[51 92 14 71 60]
 [20 82 86 74 74]
 [87 99 23  2 21]]`,
            traps: [
              'Paper typo alert: May 2024 Q1 says "3 different subjects" in line 1 and "5 subjects" in the bullet points. State your assumption explicitly in a comment: shape (3, 5) matches the stem and Q3.',
              'Use upper bound 101 in np.random.randint(0, 101, ...) because randint excludes the upper bound.',
            ],
            markingScheme: [
              { criterion: 'Importing NumPy and creating ONE 2D array with proper shape', marks: 12 },
              { criterion: 'Random generation in [0, 100] inclusive stored in the array', marks: 13 },
            ],
          },
        ],
      },
      {
        id: 'may-2024-q2',
        number: 'Q2',
        title: 'Customer Feedback Simulation, Statistical Functions & Histogram',
        totalMarks: 25,
        topics: ['numpy-arrays', 'descriptive-stats', 'matplotlib-viz'],
        relatedLab: 'stats-viz',
        stem: 'A company wants to analyze customer feedback, improve customer satisfaction, and identify recurring issues. Feedback ratings are integers from 1 ("awful") to 5 ("excellent").',
        parts: [
          {
            id: 'may-2024-q2-full',
            label: 'Full Question 2',
            marks: 25,
            prompt: 'Write a Python program simulating 1,000 random ratings between 1 and 5, and create functions to calculate average rating, mode, median, standard deviation, and plot a histogram for the ratings.',
            hint: 'Define five functions (mean, mode, median, std_dev, plot_histogram), generate 1,000 random integers in [1, 5] using randint(1, 6, 1000), and plot centered integer bins.',
            explanation: [
              'Each requested operation is encapsulated in its own Python function so the script is modular, readable, and matches the 5 bullet specifications.',
            ],
            pythonCode: `# Q2 (May 2024): Customer Feedback Analysis Program
import numpy as np
import matplotlib.pyplot as plt
import statistics

np.random.seed(42)
ratings = np.random.randint(1, 6, size=1000)

def calc_average(arr):
    return float(np.mean(arr))

def calc_mode(arr):
    return statistics.multimode(arr.tolist())

def calc_median(arr):
    return float(np.median(arr))

def calc_std_dev(arr):
    return float(np.std(arr, ddof=1))

def plot_ratings_histogram(arr):
    plt.figure(figsize=(9, 5))
    plt.hist(arr, bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5], rwidth=0.78, color="#2D6A4F", edgecolor="#1B2A24")
    plt.xticks([1, 2, 3, 4, 5], ["1 Awful", "2 Bad", "3 Neutral", "4 Good", "5 Excellent"])
    plt.title("Customer Feedback Ratings Histogram (1,000 Samples)")
    plt.xlabel("Rating")
    plt.ylabel("Frequency")
    plt.grid(axis="y", linestyle="--", alpha=0.45)
    plt.tight_layout()
    plt.show()

print(f"Average            : {calc_average(ratings):.4f}")
print(f"Mode               : {calc_mode(ratings)}")
print(f"Median             : {calc_median(ratings):.1f}")
print(f"Standard Deviation : {calc_std_dev(ratings):.4f}")
plot_ratings_histogram(ratings)`,
            consoleOutput: `Average            : 3.0040
Mode               : [1]
Median             : 3.0
Standard Deviation : 1.4332`,
            traps: [
              'Always verify randint(1, 6, size=1000) includes 5; randint(1, 5, size=1000) silently caps ratings at 4.',
              'Center discrete integer bars using bin edges [0.5, 1.5, 2.5, 3.5, 4.5, 5.5].',
            ],
            markingScheme: [
              { criterion: 'Simulating 1,000 random integers between 1 and 5 inclusive', marks: 4 },
              { criterion: 'Average, mode, median, standard deviation functions (4 marks each)', marks: 16 },
              { criterion: 'Histogram plotting function with labels and title', marks: 5 },
            ],
            labLink: 'stats-viz',
          },
        ],
      },
      {
        id: 'may-2024-q3',
        number: 'Q3',
        title: 'Pandas DataFrame Conversion & Student vs Class Averages',
        totalMarks: 25,
        topics: ['pandas-dataframes'],
        relatedLab: 'pandas-query',
        stem: 'Pandas DataFrame is useful for organizing data into rows and columns making it easier to clean, analyze, and manipulate than a NumPy array.',
        parts: [
          {
            id: 'may-2024-q3-full',
            label: 'Full Question 3',
            marks: 25,
            prompt: 'Write Python code to: (1) convert the Q1 NumPy array into a Pandas DataFrame where column names represent the students and row indexes represent the Final Exams, (2) get the average grade of each student across the Final Exams, and (3) get the average of the class for each conducted Final Exam.',
            hint: 'Use pd.DataFrame(marks_array, index=["Exam 1", "Exam 2", "Exam 3"], columns=["Student 1", ..., "Student 5"]), then df.mean(axis=0) for each student and df.mean(axis=1) for each Final Exam.',
            explanation: [
              'Pass index for the 3 Final Exams and columns for the 5 students.',
              'df.mean(axis=0) computes each student column mean across all Final Exams.',
              'df.mean(axis=1) computes the class mean across all 5 students for each Final Exam row.',
            ],
            pythonCode: `# Q3 (May 2024): NumPy Array to Pandas DataFrame + Student & Class Averages
import pandas as pd

student_names = ["Student 1", "Student 2", "Student 3", "Student 4", "Student 5"]
final_exams = ["Exam 1", "Exam 2", "Exam 3"]

df_grades = pd.DataFrame(marks_array, index=final_exams, columns=student_names)
print("Final Exam Grades DataFrame:")
print(df_grades)

# Average grade of each student across the Final Exams (column-wise)
avg_per_student = df_grades.mean(axis=0)
print("\nAverage Grade per Student:")
print(avg_per_student.round(2))

# Class average for each conducted Final Exam (row-wise)
class_avg_per_exam = df_grades.mean(axis=1)
print("\nClass Average per Final Exam:")
print(class_avg_per_exam.round(2))`,
            consoleOutput: `Final Exam Grades DataFrame:
        Student 1  Student 2  Student 3  Student 4  Student 5
Exam 1         51         92         14         71         60
Exam 2         20         82         86         74         74
Exam 3         87         99         23          2         21

Average Grade per Student:
Student 1    52.67
Student 2    91.00
Student 3    41.00
Student 4    49.00
Student 5    51.67
dtype: float64

Class Average per Final Exam:
Exam 1    57.6
Exam 2    67.2
Exam 3    46.4
dtype: float64`,
            traps: [
              'Check axis orientation carefully: axis=0 averages down columns (per student); axis=1 averages across rows (per Final Exam).',
            ],
            markingScheme: [
              { criterion: 'Converting Q1 array to DataFrame with named student columns and exam row indexes', marks: 9 },
              { criterion: 'Student averages using df.mean(axis=0)', marks: 8 },
              { criterion: 'Class average per Final Exam using df.mean(axis=1)', marks: 8 },
            ],
            labLink: 'pandas-query',
          },
        ],
      },
      {
        id: 'may-2024-q4',
        number: 'Q4',
        title: 'Retail Sales Transactions Analysis Using Lists & Tuples',
        totalMarks: 25,
        topics: ['pipelines-tuples'],
        relatedLab: 'retail-tuples',
        stem: 'A retail company wants to analyze sales transaction data provided as a list of tuples: (Product ID, Product name, Unit price, Quantity sold, Sales date).',
        figureTitle: 'FIGURE Q4: Sample Retail Data',
        figureCode: `sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]`,
        parts: [
          {
            id: 'may-2024-q4-full',
            label: 'Full Question 4',
            marks: 25,
            prompt: 'Develop a Python program using lists and tuples to calculate and print: (1) total sales revenue for each product, (2) the best-selling product (highest total quantity sold), and (3) the days with the highest sales volume.',
            hint: 'Unpack each 5-tuple, aggregate revenue and quantity per product plus volume per date, then find the maxima handling ties.',
            explanation: [
              'Iterate over sales_data unpacking (pid, name, price, qty, date), compute revenue = price * qty, and aggregate totals cleanly.',
              'Headphones leads in quantity sold (300 units) and 2023-06-03 leads in daily unit volume (300 units), while Smartphone and 2023-06-02 lead in revenue ($96,000.00).',
            ],
            pythonCode: `# Q4 (May 2024): Retail Sales Analysis Using Lists & Tuples
sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]

product_revenue = {}
product_quantity = {}
daily_units = {}
daily_revenue = {}

for pid, name, price, qty, date in sales_data:
    rev = price * qty
    product_revenue[name] = product_revenue.get(name, 0.0) + rev
    product_quantity[name] = product_quantity.get(name, 0) + qty
    daily_units[date] = daily_units.get(date, 0) + qty
    daily_revenue[date] = daily_revenue.get(date, 0.0) + rev

print("Total Sales Revenue per Product:")
for name, rev in product_revenue.items():
    print(f"  {name:<12}: \${rev:,.2f}")

best_qty = max(product_quantity.values())
best_products = [p for p, q in product_quantity.items() if q == best_qty]
print(f"\nBest-Selling Product (Quantity): {', '.join(best_products)} ({best_qty} units)")

max_units = max(daily_units.values())
best_unit_days = [d for d, u in daily_units.items() if u == max_units]
max_rev = max(daily_revenue.values())
best_rev_days = [d for d, r in daily_revenue.items() if r == max_rev]

print(f"Highest Sales Volume Day (Units)  : {', '.join(best_unit_days)} ({max_units} units)")
print(f"Highest Sales Volume Day (Revenue): {', '.join(best_rev_days)} (\${max_rev:,.2f})")`,
            consoleOutput: `Total Sales Revenue per Product:
  Laptop      : $60,000.00
  Smartphone  : $96,000.00
  Headphones  : $30,000.00
  Tablet      : $48,000.00

Best-Selling Product (Quantity): Headphones (300 units)
Highest Sales Volume Day (Units)  : 2023-06-03 (300 units)
Highest Sales Volume Day (Revenue): 2023-06-02 ($96,000.00)`,
            traps: [
              'Do not confuse highest revenue product (Smartphone) with best-selling product by quantity sold (Headphones).',
              'Use dictionary aggregation instead of single-pass max on raw tuples so repeated product names or dates still sum accurately.',
            ],
            markingScheme: [
              { criterion: 'Reading and unpacking tuples from sales_data list', marks: 5 },
              { criterion: 'Total revenue for each product', marks: 7 },
              { criterion: 'Best-selling product by quantity sold', marks: 6 },
              { criterion: 'Day(s) with highest sales volume', marks: 7 },
            ],
            labLink: 'retail-tuples',
          },
        ],
      },
    ],
  },
];
