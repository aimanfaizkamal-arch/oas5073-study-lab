import type { LecturerExerciseSet } from '../types';

export const LECTURER_EXERCISE_SETS: LecturerExerciseSet[] = [
  {
    id: 'data-structures',
    title: 'Understanding Basic Data Structures of Python',
    shortLabel: 'Data structures (6)',
    sourceNote: 'UTP OAS5073 Lecturer Exercise Sheet: Lists, Tuples, and Dictionaries',
    description: 'Six core Python exercises covering list slicing, dictionary key uniqueness, mutability vs immutability, list repetition UDFs, and alphabetical sorting.',
    exercises: [
      {
        id: 'ds-ex-1',
        number: 'Exercise 1',
        title: 'Airline Boarding Queue Extraction in Exactly 3 Statements',
        topic: 'pipelines-tuples',
        prompt: 'An airline boarding system has an ordered list of passenger names waiting in line: passenger_line = ["Alice", "Bob", "Charlie", "David", "Eva"]. Write EXACTLY three Python statements to separate the very first passenger (priority_passenger), extract the rest of the queue (remaining_line), and count the remaining passengers (remaining_count).',
        starterCode: `passenger_line = ["Alice", "Bob", "Charlie", "David", "Eva"]`,
        hint: 'Use zero-based indexing [0] for the first passenger, slice [1:] for everyone after index 0, and len() for the count.',
        explanation: [
          'Statement 1 uses index 0 to extract "Alice" without mutating passenger_line.',
          'Statement 2 uses slice [1:] to capture a new list starting from index 1 through the end.',
          'Statement 3 uses len(remaining_line) to return 4 dynamically (works for any queue length).',
        ],
        pythonCode: `passenger_line = ["Alice", "Bob", "Charlie", "David", "Eva"]

# Exactly three Python statements:
priority_passenger = passenger_line[0]
remaining_line = passenger_line[1:]
remaining_count = len(remaining_line)

print("priority_passenger ->", repr(priority_passenger))
print("remaining_line     ->", remaining_line)
print("remaining_count    ->", remaining_count)`,
        consoleOutput: `priority_passenger -> 'Alice'
remaining_line     -> ['Bob', 'Charlie', 'David', 'Eva']
remaining_count    -> 4`,
        traps: [
          'Using passenger_line.pop(0) mutates the original list in place; indexing [0] and slicing [1:] keeps passenger_line intact.',
          'Hardcoding remaining_count = 4 loses marks: always compute len(remaining_line).',
        ],
      },
      {
        id: 'ds-ex-2',
        number: 'Exercise 2',
        title: 'Duplicate Dictionary Keys Observation',
        topic: 'pipelines-tuples',
        prompt: 'Execute the given employee_profile dictionary containing two "role" entries in Jupyter Notebook. What unique property of Python dictionaries do you observe?',
        starterCode: `employee_profile = {
    "name": "Alex",
    "role": "Developer",
    "salary": 5000,
    "role": "Manager"
}
print(employee_profile)`,
        hint: 'Observe which value survives for the key "role" and how many keys remain in the printed dictionary.',
        explanation: [
          'Unique Key Property: Dictionary keys must be unique. While duplicate values are allowed across different keys, defining the same key ("role") more than once causes the later assignment ("Manager") to silently overwrite the earlier value ("Developer").',
          'Notice the key position remains where "role" was first inserted (Python 3.7+ insertion order), so the printed dictionary has only 3 keys: name, role ("Manager"), and salary.',
        ],
        pythonCode: `employee_profile = {
    "name": "Alex",
    "role": "Developer",
    "salary": 5000,
    "role": "Manager"
}
print(employee_profile)
print("Number of unique keys:", len(employee_profile))`,
        consoleOutput: `{'name': 'Alex', 'role': 'Manager', 'salary': 5000}
Number of unique keys: 3`,
        traps: [
          'Python does NOT raise a SyntaxError or KeyError on duplicate literal keys: it silently keeps the last assigned value.',
        ],
      },
      {
        id: 'ds-ex-3',
        number: 'Exercise 3',
        title: 'Proving Dictionaries Are Mutable',
        topic: 'pipelines-tuples',
        prompt: 'Provide example Python code segments using dictionaries to prove that dictionaries are mutable.',
        hint: 'Demonstrate all three in-place mutation operations while showing id(d) stays unchanged: modifying an existing key, adding a new key-value pair, and deleting a key with del or .pop().',
        explanation: [
          'A data structure is mutable if its contents can be modified in place without creating a new object in memory (same object id()).',
          'Dictionaries allow updating values (d["salary"] = 6200), inserting new keys (d["department"] = "Analytics"), and removing keys (del d["temp"]) in place.',
        ],
        pythonCode: `employee = {"name": "Alex", "role": "Manager", "salary": 5000}
original_id = id(employee)

# 1. Modify an existing value in place
employee["salary"] = 6200

# 2. Add a new key-value pair in place
employee["department"] = "Data Analytics"

# 3. Remove a key in place
del employee["role"]

print("Mutated dictionary:", employee)
print("Same memory object (id unchanged)?", id(employee) == original_id)`,
        consoleOutput: `Mutated dictionary: {'name': 'Alex', 'salary': 6200, 'department': 'Data Analytics'}
Same memory object (id unchanged)? True`,
        traps: [
          'Checking id(employee) before and after proves true in-place mutability rather than variable reassignment.',
        ],
      },
      {
        id: 'ds-ex-4',
        number: 'Exercise 4',
        title: 'Immutable Data Structure: Tuple vs Dictionary',
        topic: 'pipelines-tuples',
        prompt: 'If you want an immutable data structure, do you prefer a dictionary or a tuple? Provide example code segments to distinguish between these two data structures.',
        hint: 'Prefer a tuple for immutability. Show that modifying a dictionary succeeds, whereas attempting to reassign an element of a tuple raises TypeError.',
        explanation: [
          'Choose a tuple whenever data integrity requires immutability (for example, individual customer transaction records in May 2026 Q1(a) or retail records in Q4).',
          'Dictionaries are mutable key-value mappings; tuples are immutable ordered sequences whose elements cannot be reassigned after creation.',
        ],
        pythonCode: `# Prefer TUPLE for an immutable data structure
record_tuple = ("101", "MOHD", 450.5)
record_dict = {"id": "101", "name": "MOHD", "amount": 450.5}

# Dictionary allows in-place modification (mutable)
record_dict["amount"] = 999.0
print("Modified dict:", record_dict)

# Tuple raises TypeError on item reassignment (immutable)
try:
    record_tuple[2] = 999.0
except TypeError as err:
    print("Tuple mutation blocked:", err)`,
        consoleOutput: `Modified dict: {'id': '101', 'name': 'MOHD', 'amount': 999.0}
Tuple mutation blocked: 'tuple' object does not support item assignment`,
        traps: [
          'Catching TypeError in a try/except block lets your Jupyter Notebook demonstrate tuple immutability cleanly without halting execution of later cells.',
        ],
      },
      {
        id: 'ds-ex-5',
        number: 'Exercise 5',
        title: 'Generalizing List Repetition with a User-Defined Function',
        topic: 'pipelines-tuples',
        prompt: 'What does a = [2] * 5 do? Generalize this behavior by creating a User-Defined Function (UDF) accepting two parameters: the element to repeat, and the count (how many times to repeat it).',
        starterCode: `a = [2] * 5`,
        hint: 'Return [element] * count inside a def repeat_element(element, count) function, optionally validating count >= 0.',
        explanation: [
          'a = [2] * 5 uses Python sequence repetition to produce [2, 2, 2, 2, 2], a list of length 5 containing the integer 2 repeated 5 times.',
          'Wrapping [element] * count in a UDF generalizes the pattern to any immutable element (int, float, string, tuple) and any non-negative count.',
        ],
        pythonCode: `def repeat_element(element, count):
    """Return a list containing 'element' repeated 'count' times."""
    if count < 0:
        raise ValueError("count must be a non-negative integer")
    return [element] * count

print("repeat_element(2, 5)    ->", repeat_element(2, 5))
print("repeat_element('UTP', 3)->", repeat_element("UTP", 3))`,
        consoleOutput: `repeat_element(2, 5)    -> [2, 2, 2, 2, 2]
repeat_element('UTP', 3)-> ['UTP', 'UTP', 'UTP']`,
        traps: [
          'Never repeat a mutable object like [[]] * 5 when you need independent inner lists, because * copies references to the same inner list (use [[] for _ in range(5)] for mutable items).',
        ],
      },
      {
        id: 'ds-ex-6',
        number: 'Exercise 6',
        title: 'Sorting AseanX Dictionary Alphabetically by Key',
        topic: 'pipelines-tuples',
        prompt: 'Let AseanX be a dictionary whose key:value pairs are country:capital. Write Python code to display the keys and values of AseanX with the keys sorted in alphabetical order.',
        starterCode: `AseanX = {
    "Malaysia": "Kuala Lumpur",
    "Indonesia": "Jakarta",
    "Philipines": "Manila",
    "Brunei": "Bandar Seri Begawan",
    "Thailand": "Bangkok"
}`,
        hint: 'Iterate over sorted(AseanX) (or sorted(AseanX.items())) to print each country and its capital in A-to-Z order.',
        explanation: [
          'sorted(AseanX) returns a new list of dictionary keys sorted alphabetically without altering AseanX.',
          'Looping over sorted(AseanX.items()) unpacks both country and capital directly in alphabetical key order.',
        ],
        pythonCode: `AseanX = {
    "Malaysia": "Kuala Lumpur",
    "Indonesia": "Jakarta",
    "Philipines": "Manila",
    "Brunei": "Bandar Seri Begawan",
    "Thailand": "Bangkok"
}

print("ASEAN Countries and Capitals (Sorted Alphabetically):")
for country, capital in sorted(AseanX.items()):
    print(f"{country}: {capital}")`,
        consoleOutput: `ASEAN Countries and Capitals (Sorted Alphabetically):
Brunei: Bandar Seri Begawan
Indonesia: Jakarta
Malaysia: Kuala Lumpur
Philipines: Manila
Thailand: Bangkok`,
        traps: [
          'Keep exact string spelling from the prompt ("Philipines") when testing against the lecturer input dictionary.',
          'Do not call AseanX.sort(): dictionaries do not have a .sort() method (only lists do). Use sorted().',
        ],
      },
    ],
  },
  {
    id: 'control-flow',
    title: 'Control Structures and Program Control in Python',
    shortLabel: 'Control flow (5)',
    sourceNote: 'UTP OAS5073 Lecturer Notes: Control Structures Self-Review & 6 Self-Learning Exercises',
    description: 'Customer payment file automation, perfect number & leap year Boolean UDFs, range generators, algorithm flowcharts, and functional programming principles.',
    exercises: [
      {
        id: 'cf-ex-0',
        number: 'Self-Review',
        title: 'Customer Payment File Automation (Reminder vs Invoice)',
        topic: 'pipelines-tuples',
        prompt: 'Implement Example 1 from the Control Structures flowchart: open a customer data file, check if contents are not empty, iterate through every record, and if payment is pending send an email reminder, otherwise send an email invoice, then close the file.',
        hint: 'Use Python "with open(...) as file:" so the file always closes automatically, skip blank lines, split each line into customer name and payment status, and branch with if/else.',
        explanation: [
          'The flowchart models Sequence (open/close file), Iteration (loop through records while not empty), and Selection (if payment_status == "pending" -> email reminder, else -> email invoice).',
          'Using a context manager (with open(...)) guarantees the final "close file" step executes even if an exception occurs.',
        ],
        pythonCode: `# Step 1: Create sample customer data file
sample_file = "customers_payments.txt"
with open(sample_file, "w", encoding="utf-8") as f:
    f.write("Alice,pending\nBob,paid\nChong,pending\nDina,paid\n")

# Step 2: Process file following the Control Structures flowchart
with open(sample_file, "r", encoding="utf-8") as f:
    lines = [line.strip() for line in f if line.strip()]

if not lines:
    print("File is empty. Closing file.")
else:
    for record in lines:
        customer_name, status = [part.strip() for part in record.split(",")]
        if status.lower() == "pending":
            print(f"[EMAIL REMINDER] Dear {customer_name}, your payment is pending.")
        else:
            print(f"[EMAIL INVOICE]  Dear {customer_name}, thank you. Invoice attached.")
print("File closed cleanly.")`,
        consoleOutput: `[EMAIL REMINDER] Dear Alice, your payment is pending.
[EMAIL INVOICE]  Dear Bob, thank you. Invoice attached.
[EMAIL REMINDER] Dear Chong, your payment is pending.
[EMAIL INVOICE]  Dear Dina, thank you. Invoice attached.
File closed cleanly.`,
        traps: [
          'Normalize status with .strip().lower() so trailing newline characters or uppercase "Pending" do not silently fall into the else branch.',
        ],
      },
      {
        id: 'cf-ex-1-2',
        number: 'Exercises 1 & 2',
        title: 'Boolean UDF is_perfect(n) and Perfect Numbers in 1 to 10,000',
        topic: 'pipelines-tuples',
        prompt: '1) Write a Boolean UDF to check whether a given integer is a perfect number. 2) Invoke that Boolean UDF to generate all perfect numbers from 1 to 10,000.',
        hint: 'A positive integer n > 1 is perfect if the sum of its proper divisors (1 up to n // 2 inclusive) equals n. Return True or False from is_perfect(n), then call it in a loop over range(1, 10001).',
        explanation: [
          'No proper divisor of n can exceed n // 2, so looping i from 1 to n // 2 + 1 cuts runtime in half (as shown in the lecturer MyPerfect.py notes).',
          'Note an important edge case: n <= 1 is NEVER perfect because 1 has no proper divisors smaller than itself (sum = 0 != 1).',
          'Between 1 and 10,000, there are exactly four perfect numbers: 6, 28, 496, and 8128.',
        ],
        pythonCode: `# Exercise 1: Boolean UDF to test if n is a perfect number
def is_perfect(n):
    if n < 2:
        return False
    sum_factors = 0
    for i in range(1, (n // 2) + 1):
        if n % i == 0:
            sum_factors += i
    return sum_factors == n

# Exercise 2: Invoke is_perfect() over range 1 to 10,000
perfect_numbers = [num for num in range(1, 10001) if is_perfect(num)]
print("Test is_perfect(6)  :", is_perfect(6))
print("Test is_perfect(5)  :", is_perfect(5))
print("Perfect numbers (1 to 10,000):", perfect_numbers)`,
        consoleOutput: `Test is_perfect(6)  : True
Test is_perfect(5)  : False
Perfect numbers (1 to 10,000): [6, 28, 496, 8128]`,
        traps: [
          'Python range(1, 10000) stops at 9,999! Use range(1, 10001) to include 10,000.',
          'Always return a Boolean (True/False) rather than only printing inside the function so Exercise 2 can test if is_perfect(num):.',
        ],
      },
      {
        id: 'cf-ex-3-4',
        number: 'Exercises 3 & 4',
        title: 'Boolean UDF is_leap_year(year) and Leap Years 1990 to 2025',
        topic: 'pipelines-tuples',
        prompt: '3) Write a Boolean UDF to check whether a given input year is a leap year. 4) Invoke that Boolean UDF to generate all leap years from 1990 to 2025 (inclusive).',
        hint: 'Gregorian leap-year rule: divisible by 4 AND not divisible by 100, OR divisible by 400.',
        explanation: [
          'A year divisible by 4 is a leap year EXCEPT century years (like 1900 or 2100), UNLESS the century year is also divisible by 400 (like 2000).',
          'Formula: (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0).',
          'In 1990 to 2025 inclusive, there are 9 leap years: 1992, 1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024.',
        ],
        pythonCode: `# Exercise 3: Boolean UDF for Gregorian leap year
def is_leap_year(year):
    return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)

# Exercise 4: Invoke is_leap_year() over 1990 to 2025 inclusive
leap_years = [yr for yr in range(1990, 2026) if is_leap_year(yr)]

print("Test 1900 (century non-leap):", is_leap_year(1900))
print("Test 2000 (400-yr leap)     :", is_leap_year(2000))
print("Leap years (1990 to 2025)   :", leap_years)
print("Total leap years found      :", len(leap_years))`,
        consoleOutput: `Test 1900 (century non-leap): False
Test 2000 (400-yr leap)     : True
Leap years (1990 to 2025)   : [1992, 1996, 2000, 2004, 2008, 2012, 2016, 2020, 2024]
Total leap years found      : 9`,
        traps: [
          'Checking only year % 4 == 0 fails on century years like 1900 and 2100! Always include the 100 and 400 rules.',
          'Use range(1990, 2026) so 2025 is included in the checked interval.',
        ],
      },
      {
        id: 'cf-ex-5',
        number: 'Exercise 5',
        title: 'Algorithm Flowcharts for Exercises 1 to 4',
        topic: 'pipelines-tuples',
        prompt: 'Design clear flowcharts for Exercises 1 to 4 (is_perfect, perfect numbers generator, is_leap_year, and leap years generator).',
        hint: 'Follow standard flowchart symbols: Terminator (Start/Stop), Input/Output (Parallelogram), Process (Rectangle), Decision (Diamond with Yes/No branches).',
        explanation: [
          'Keep each flowchart aligned one-to-one with its Python control structures (sequence, decision diamonds, loop back-edges, and return terminators).',
        ],
        writtenPoints: [
          {
            heading: 'Flowchart 1: is_perfect(n)',
            points: [
              'Start -> Input integer n -> Decision: Is n < 2? (Yes -> Return False -> End)',
              'No -> Process: sum_factors = 0, i = 1',
              'Loop Decision: Is i <= n // 2? (No -> Decision: Is sum_factors == n? Yes -> Return True; No -> Return False -> End)',
              'Loop Body: Decision: Is n % i == 0? (Yes -> sum_factors = sum_factors + i) -> Process: i = i + 1 -> Back to Loop Decision',
            ],
          },
          {
            heading: 'Flowchart 2: Perfect Numbers in Range [1, 10000]',
            points: [
              'Start -> Process: results = [], num = 1',
              'Loop Decision: Is num <= 10000? (No -> Output results -> End)',
              'Yes -> Call is_perfect(num) -> Decision: Returned True? (Yes -> Append num to results)',
              'Process: num = num + 1 -> Back to Loop Decision',
            ],
          },
          {
            heading: 'Flowchart 3: is_leap_year(year)',
            points: [
              'Start -> Input year -> Decision 1: Is year % 400 == 0? (Yes -> Return True -> End)',
              'No -> Decision 2: Is year % 100 == 0? (Yes -> Return False -> End)',
              'No -> Decision 3: Is year % 4 == 0? (Yes -> Return True; No -> Return False -> End)',
            ],
          },
          {
            heading: 'Flowchart 4: Leap Years in Range [1990, 2025]',
            points: [
              'Start -> Process: leaps = [], yr = 1990',
              'Loop Decision: Is yr <= 2025? (No -> Output leaps -> End)',
              'Yes -> Call is_leap_year(yr) -> Decision: Returned True? (Yes -> Append yr to leaps)',
              'Process: yr = yr + 1 -> Back to Loop Decision',
            ],
          },
        ],
        traps: [
          'Always label both outgoing branches (Yes and No) on every Decision diamond, and ensure every loop has an explicit counter increment to prevent an infinite loop.',
        ],
      },
      {
        id: 'cf-ex-6',
        number: 'Exercise 6',
        title: 'Primary Advantages of Functional Programming with Python Examples',
        topic: 'descriptive-stats',
        prompt: 'Explain the primary advantages of Functional Programming with concrete Python examples.',
        hint: 'Cover pure functions (predictable, side-effect-free), immutability (safer pipelines), modularity & composability (map, filter, lambda, *args), and easier unit testing/debugging.',
        explanation: [
          'Functional programming treats computation as the evaluation of pure functions that avoid mutating shared state, making analytical data pipelines easier to verify and scale.',
        ],
        writtenPoints: [
          {
            heading: 'Core Advantages of Functional Programming',
            points: [
              '1. Predictability & No Side Effects (Pure Functions): Given the same input, a pure function always returns the same output without modifying external variables.',
              '2. Easier Testing & Debugging: Independent functions like is_perfect(n) or is_leap_year(y) can be unit-tested in isolation without setting up global state.',
              '3. Immutability & Data Integrity: Transforming data into new collections (e.g., list of tuples in May 2026 Q1) prevents accidental downstream corruption.',
              '4. Concise Composability & Parallel Readiness: Higher-order functions (map, filter, sorted with key) express data transformations declaratively and parallelize cleanly across cloud clusters (such as Apache Spark).',
            ],
          },
        ],
        pythonCode: `# Functional programming examples in Python
scores = [51, 92, 14, 71, 60, 88]

# 1. Pure function + filter() (does not mutate original 'scores')
distinctions = list(filter(lambda s: s >= 80, scores))

# 2. Pure transformation with map()
curved = list(map(lambda s: min(s + 5, 100), scores))

# 3. Variadic pure helper (*args behaves as an immutable tuple)
def sum_all_numbers(*args):
    return sum(args)

print("Original unchanged:", scores)
print("Distinctions >= 80:", distinctions)
print("Curved (+5 cap 100):", curved)
print("Sum via *args     :", sum_all_numbers(10, 20, 30, 40))`,
        consoleOutput: `Original unchanged: [51, 92, 14, 71, 60, 88]
Distinctions >= 80: [92, 88]
Curved (+5 cap 100): [56, 97, 19, 76, 65, 93]
Sum via *args     : 100`,
        traps: [
          'Remember that map() and filter() return lazy iterators in Python 3: wrap them in list(...) when printing.',
        ],
      },
    ],
  },
  {
    id: 'nelli-textbook',
    title: 'Textbook Drills: Fabio Nelli Chapters 3 & 4 (NumPy & Pandas)',
    shortLabel: 'Nelli Ch 3 & 4 (4)',
    sourceNote: 'F. Nelli, Python Data Analytics (Apress, 2018): Chapters 3 and 4 assigned by lecturer',
    description: 'High-yield NumPy and Pandas mechanics directly from the lecturer textbook chapters: copies vs views, broadcasting, dot product, NaN alignment, and MultiIndex reshaping.',
    exercises: [
      {
        id: 'nl-ex-1',
        number: 'Nelli Ch 3.1',
        title: 'NumPy Copies vs Views and Matrix Product vs Element-Wise *',
        topic: 'numpy-arrays',
        prompt: 'Demonstrate why slicing a NumPy array creates a view (not a copy) unlike Python lists, how .copy() prevents mutation leaks, and contrast element-wise A * B against true matrix multiplication np.dot(A, B).',
        hint: 'Mutate a[0] = 99 after creating view = a[0:2] and cloned = a.copy(); compare A * B with np.dot(A, B) on 3 x 3 matrices.',
        explanation: [
          'NumPy slices return views sharing the same underlying memory buffer, so modifying the original array also mutates the slice. Always call .copy() when you need an independent array.',
          'In NumPy, A * B multiplies element-by-element at matching positions, whereas np.dot(A, B) (or A @ B) computes the linear algebra matrix product (and note np.dot(A, B) != np.dot(B, A)).',
        ],
        pythonCode: `import numpy as np

# 1. View vs Copy
a = np.array([1, 2, 3, 4])
view_slice = a[0:2]
safe_copy = a.copy()
a[0] = 99
print("After a[0] = 99 -> view_slice:", view_slice, "| safe_copy:", safe_copy)

# 2. Element-wise * vs Matrix product np.dot()
A = np.arange(0, 9).reshape(3, 3)
B = np.ones((3, 3))
print("\nElement-wise A * B:\n", A * B)
print("\nMatrix product np.dot(A, B):\n", np.dot(A, B))`,
        consoleOutput: `After a[0] = 99 -> view_slice: [99  2] | safe_copy: [1 2 3 4]

Element-wise A * B:
 [[0. 1. 2.]
 [3. 4. 5.]
 [6. 7. 8.]]

Matrix product np.dot(A, B):
 [[ 3.  3.  3.]
 [12. 12. 12.]
 [21. 21. 21.]]`,
        traps: [
          'Even simple assignment b = a in NumPy does NOT copy data; b and a reference the exact same ndarray.',
        ],
      },
      {
        id: 'nl-ex-2',
        number: 'Nelli Ch 3.2',
        title: 'Vectorization, Broadcasting, Stacking, and apply_along_axis',
        topic: 'numpy-arrays',
        prompt: 'Show NumPy broadcasting adding a 1D array of length 4 to a 4 x 4 matrix, vertical/horizontal stacking (vstack/hstack), and computing column/row means via np.apply_along_axis.',
        hint: 'Broadcasting stretches dimensions of size 1 (or missing leading dimensions) to match the larger array.',
        explanation: [
          'Two arrays are broadcast-compatible when trailing dimensions are either equal or one of them is 1.',
          'np.apply_along_axis(np.mean, axis=0, arr=A) applies a function column-by-column; axis=1 applies it row-by-row.',
        ],
        pythonCode: `import numpy as np

A = np.arange(16).reshape(4, 4)
b = np.arange(4)

# Broadcasting: (4, 4) + (4,) -> row b replicated across all 4 rows
print("Broadcast A + b (first 2 rows):\n", (A + b)[:2])

# Apply along axis
print("Column means (axis=0):", np.apply_along_axis(np.mean, axis=0, arr=A))
print("Row means    (axis=1):", np.apply_along_axis(np.mean, axis=1, arr=A))

# Horizontal split into 2 halves
left, right = np.hsplit(A, 2)
print("hsplit shapes:", left.shape, right.shape)`,
        consoleOutput: `Broadcast A + b (first 2 rows):
 [[0 2 4 6]
 [4 6 8 10]]
Column means (axis=0): [ 6.  7.  8.  9.]
Row means    (axis=1): [ 1.5  5.5  9.5 13.5]
hsplit shapes: (4, 2) (4, 2)`,
        traps: [
          'In np.split / np.apply_along_axis, axis=0 operates down columns (row index changes) while axis=1 operates across rows (column index changes).',
        ],
      },
      {
        id: 'nl-ex-3',
        number: 'Nelli Ch 4.1',
        title: 'Pandas Series Alignment, NaN Filtering, dropna(how="all"), and fillna()',
        topic: 'pandas-dataframes',
        prompt: 'Demonstrate Pandas label-aligned Series addition producing NaN for non-overlapping labels, dropping only all-NaN rows with dropna(how="all"), and column-specific imputation with fillna({...}).',
        hint: 'When adding two Series with partially overlapping labels, matching labels sum and unmatched labels become NaN. Plain frame.dropna() deletes any row with even ONE NaN.',
        explanation: [
          'Automatic index alignment is one of the defining strengths of Pandas: arithmetic aligns by index label rather than raw position.',
          'Default frame.dropna() drops any row containing at least one NaN; use frame.dropna(how="all") to drop only completely empty rows, or fillna({"col": value}) to preserve valid data.',
        ],
        pythonCode: `import pandas as pd
import numpy as np

s1 = pd.Series([3, 2, 5, 1], index=["white", "yellow", "green", "blue"])
s2 = pd.Series([1, 4, 7, 2], index=["white", "yellow", "black", "blue"])
print("Label-aligned s1 + s2:\n", s1 + s2)

frame3 = pd.DataFrame(
    [[6, np.nan, 6], [np.nan, np.nan, np.nan], [2, np.nan, 5]],
    index=["blue", "green", "red"],
    columns=["ball", "mug", "pen"],
)
print("\ndropna(how='all'):\n", frame3.dropna(how="all"))
print("\nColumn-specific fillna:\n", frame3.fillna({"ball": 1, "mug": 0, "pen": 99}))`,
        consoleOutput: `Label-aligned s1 + s2:
black     NaN
blue      3.0
green     NaN
white     4.0
yellow    6.0
dtype: float64

dropna(how='all'):
      ball  mug  pen
blue   6.0  NaN  6.0
red    2.0  NaN  5.0

Column-specific fillna:
      ball  mug   pen
blue   6.0  0.0   6.0
green  1.0  0.0  99.0
red    2.0  0.0   5.0`,
        traps: [
          'Calling frame3.dropna() without how="all" returns an Empty DataFrame because column "mug" has NaN in every row!',
        ],
      },
      {
        id: 'nl-ex-4',
        number: 'Nelli Ch 4.2',
        title: 'Sorting, Ranking, Correlation Matrices, and MultiIndex stack()/unstack()',
        topic: 'pandas-dataframes',
        prompt: 'Show DataFrame sorting by column (sort_values(by=...)), computing correlation and covariance matrices (.corr(), .cov()), and reshaping between a 2D DataFrame and a 2-level MultiIndex Series with stack() and unstack().',
        hint: 'frame.stack() pivots columns into an inner row index level (producing a MultiIndex Series); .unstack() reverses it back into a 2D DataFrame.',
        explanation: [
          'sort_index() orders rows or columns by label; sort_values(by="col") orders rows by cell values.',
          'frame.corr() returns the pairwise Pearson correlation matrix across all numeric columns; frame.cov() returns the covariance matrix.',
          'Hierarchical indexing (MultiIndex) lets a 2D table represent higher-dimensional slices cleanly with stack(), unstack(), and swaplevel().',
        ],
        pythonCode: `import pandas as pd

frame2 = pd.DataFrame(
    [[1, 4, 3, 6], [4, 5, 6, 1], [3, 3, 1, 5], [4, 1, 6, 4]],
    index=["red", "blue", "yellow", "white"],
    columns=["ball", "pen", "pencil", "paper"],
)

print("Sorted by 'pen' descending:\n", frame2.sort_values(by="pen", ascending=False))
print("\nCorrelation matrix (rounded 2 dp):\n", frame2.corr().round(2))

stacked = frame2.stack()
print("\nStacked MultiIndex Series (first 6 items):\n", stacked.head(6))
print("\nUnstacked back to DataFrame shape:", stacked.unstack().shape)`,
        consoleOutput: `Sorted by 'pen' descending:
        ball  pen  pencil  paper
blue       4    5       6      1
red        1    4       3      6
yellow     3    3       1      5
white      4    1       6      4

Correlation matrix (rounded 2 dp):
        ball   pen  pencil  paper
ball    1.00 -0.28    0.58  -0.76
pen    -0.28  1.00   -0.08  -0.36
pencil  0.58 -0.08    1.00  -0.69
paper  -0.76 -0.36   -0.69   1.00

Stacked MultiIndex Series (first 6 items):
red   ball      1
      pen       4
      pencil    3
      paper     6
blue  ball      4
      pen       5
dtype: int64

Unstacked back to DataFrame shape: (4, 4)`,
        traps: [
          'Note: Modern Pandas 2.x replaced frame.sum(level="colors") from the 2018 Nelli book with frame.groupby(level="colors").sum()!',
        ],
      },
    ],
  },
];

export const LIST_VS_DICT_TABLE = [
  { feature: 'Data structure', list: 'Ordered sequence of values ([])', dict: 'Collection of unique key:value pairs ({})' },
  { feature: 'How to access', list: 'By numeric position index (my_list[0])', dict: 'By key label (my_dict["age"])' },
  { feature: 'Ordering', list: 'Maintains strict index order', dict: 'Maintains insertion order (Python 3.7+), looked up by key' },
  { feature: 'Duplicates', list: 'Allows duplicate values', dict: 'Values can duplicate; keys must be unique' },
  { feature: 'Lookup speed', list: 'Linear scan O(n)', dict: 'Constant-time hash lookup O(1)' },
];
