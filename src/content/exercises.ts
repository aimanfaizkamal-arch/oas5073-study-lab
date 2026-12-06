import type { ExerciseSet } from './types';

export const exerciseSets: ExerciseSet[] = [
  {
    id: 'data-structures',
    title: 'Understanding basic data structures',
    source: 'Lecturer exercise sheet: Self_Review_Exercise',
    exercises: [
      {
        id: 'ds-1',
        number: 'Exercise 1',
        title: 'Boarding queue in exactly three statements',
        prompt: ['An airline boarding system has an ordered list of passenger names. Separate the first passenger from the rest of the queue and count the remaining passengers, in exactly three Python statements.', 'Input: "Alice", "Bob", "Charlie", "David", "Eva". Expected: priority_passenger "Alice", remaining_line ["Bob", "Charlie", "David", "Eva"], remaining_count 4.'],
        code: 'exercises/ds-1',
        notes: ['Index 0 is the first item; the slice `[1:]` is everything after it.', 'The slice builds a new list, so the original queue is untouched.', 'Unpacking (`first, *rest = line`) also works, but uses one statement for two values: count your statements.'],
      },
      {
        id: 'ds-2',
        number: 'Exercise 2',
        title: 'A dictionary with a repeated key',
        prompt: ['Run the dictionary below in Jupyter. What unique property of dictionaries does it show?', '`employee_profile = {"name": "Alex", "role": "Developer", "salary": 5000, "role": "Manager"}`'],
        code: 'exercises/ds-2',
        notes: ['Keys are unique. The later "role" replaces the earlier one without any error, so the dictionary has three keys.', 'The position of "role" stays where it first appeared; only its value changes.'],
      },
      {
        id: 'ds-3',
        number: 'Exercise 3',
        title: 'Proving dictionaries are mutable',
        prompt: ['Write example code that uses dictionaries to prove that dictionaries are mutable.'],
        code: 'exercises/ds-3',
        notes: ['Mutable means the same object changes in place. `id()` before and after shows it is still the same object.', 'Update, add, delete and bulk-update all work without creating a new dictionary.'],
      },
      {
        id: 'ds-4',
        number: 'Exercise 4',
        title: 'Tuple or dictionary for immutable data',
        prompt: ['If you want an immutable data structure, would you prefer a dictionary or a tuple? Give example code that distinguishes the two.'],
        code: 'exercises/ds-4',
        notes: ['A tuple. Assigning to one of its items raises TypeError.', 'Because tuples cannot change they are hashable, so they can be dictionary keys; lists cannot.'],
      },
      {
        id: 'ds-5',
        number: 'Exercise 5',
        title: 'Generalising [2] * 5 with a UDF',
        prompt: ['`a = [2] * 5` creates [2, 2, 2, 2, 2]. Generalise this with a user-defined function that accepts the element to repeat and the count.'],
        code: 'exercises/ds-5',
        notes: ['`[element] * count` builds the list in one step.', 'With a mutable element, every slot points at the same object: `[[]] * 3` gives three references to one list.'],
      },
      {
        id: 'ds-6',
        number: 'Exercise 6',
        title: 'AseanX capitals in alphabetical order',
        prompt: ['AseanX is a dictionary of country:capital pairs. Display the keys and values with the keys sorted alphabetically.'],
        code: 'exercises/ds-6',
        notes: ['`sorted(d)` returns the keys in order; look each value up inside the loop.', '"Philipines" is spelled as on the sheet. Keep the data as given.'],
      },
    ],
  },
  {
    id: 'control-flow',
    title: 'Program control in Python',
    source: 'Lecturer notes: Python-ControlFlow and ControlStructuresPrinciples',
    exercises: [
      {
        id: 'cf-payments',
        number: 'Self-review',
        title: 'Reminder or invoice from a customer file',
        prompt: ['Process customer records stored in a data file. Open the file, iterate through every record; if payment is pending, email a reminder, otherwise email an invoice. Create the data file yourself and write code that emulates the design.'],
        code: 'exercises/cf-payments',
        notes: ['The three principles in one program: sequence (open, read), iteration (for each line) and selection (pending or not).', 'The answer writes the file first so it runs anywhere. In Jupyter you can write it in Notepad instead, as the sheet suggests.', 'send_email only prints. Sending real mail needs smtplib and an account, which the exercise does not ask for.'],
        flow: [
          {
            title: 'Payment emails',
            steps: [
              { kind: 'start', text: 'Start' },
              { kind: 'io', text: 'Open customers.csv, skip the header' },
              { kind: 'decision', text: 'Another record?', yes: 'Read name, email, amount, status', no: 'End' },
              { kind: 'decision', text: 'status == "pending"?', yes: 'Email a payment reminder', no: 'Email the invoice' },
              { kind: 'process', text: 'Back to "Another record?"' },
              { kind: 'end', text: 'End' },
            ],
            plantuml: `@startuml
start
:Open customers.csv;
:Skip header line;
while (Another record?) is (yes)
  :Read name, email, amount, status;
  if (status == "pending"?) then (yes)
    :Email payment reminder;
  else (no)
    :Email invoice;
  endif
endwhile (no)
stop
@enduml`,
          },
        ],
      },
      {
        id: 'cf-perfect',
        number: 'Exercises 1 and 2',
        title: 'Perfect numbers from 1 to 10,000',
        prompt: ['1) Write a Boolean function (UDF) to check whether a given number is a perfect number.', '2) Write a program that invokes the Boolean function to generate perfect numbers for a given range (example 1 to 10,000).'],
        code: 'exercises/cf-perfect',
        notes: ['A perfect number equals the sum of its factors excluding itself: 6 = 1 + 2 + 3.', 'The notes stop the factor loop at N / 2 because no factor lies between N / 2 and N. The answer uses `range(1, n // 2 + 1)` so N / 2 itself is tested.', 'The last cell pairs factors (i and n // i) and stops at the square root, about 50 times fewer steps for n = 10,000. In the browser the N / 2 version takes a few seconds.'],
        flow: [
          {
            title: 'is_perfect(n)',
            steps: [
              { kind: 'start', text: 'Start with n' },
              { kind: 'process', text: 'sum_factors = 0, i = 1' },
              { kind: 'decision', text: 'i <= n // 2?', yes: 'Test n % i', no: 'Compare the sum' },
              { kind: 'decision', text: 'n % i == 0?', yes: 'sum_factors += i', no: 'Skip' },
              { kind: 'process', text: 'i += 1, back to "i <= n // 2?"' },
              { kind: 'decision', text: 'sum_factors == n?', yes: 'Return True', no: 'Return False' },
              { kind: 'end', text: 'End' },
            ],
            plantuml: `@startuml
start
:Input n;
:sum_factors = 0;
:i = 1;
while (i <= n // 2?) is (yes)
  if (n % i == 0?) then (yes)
    :sum_factors = sum_factors + i;
  endif
  :i = i + 1;
endwhile (no)
if (sum_factors == n?) then (yes)
  :return True;
else (no)
  :return False;
endif
stop
@enduml`,
          },
          {
            title: 'Perfect numbers in a range',
            steps: [
              { kind: 'start', text: 'Start with start, stop' },
              { kind: 'process', text: 'n = start, found = []' },
              { kind: 'decision', text: 'n <= stop?', yes: 'Call is_perfect(n)', no: 'Print found' },
              { kind: 'decision', text: 'is_perfect(n)?', yes: 'Append n to found', no: 'Skip' },
              { kind: 'process', text: 'n += 1, back to "n <= stop?"' },
              { kind: 'end', text: 'End' },
            ],
            plantuml: `@startuml
start
:Input start, stop;
:found = [];
:n = start;
while (n <= stop?) is (yes)
  if (is_perfect(n)?) then (yes)
    :append n to found;
  endif
  :n = n + 1;
endwhile (no)
:Print found;
stop
@enduml`,
          },
        ],
      },
      {
        id: 'cf-leap',
        number: 'Exercises 3 and 4',
        title: 'Leap years from 1990 to 2025',
        prompt: ['3) Write a Boolean function to check whether a given year is a leap year.', '4) Write a program that invokes it to generate the leap years in a range (1990 to 2025).'],
        code: 'exercises/cf-leap',
        notes: ['Divisible by 4 is a leap year, except century years, which must also be divisible by 400. 1900 is not a leap year; 2000 is.', 'Test the order of the rules on 1900 and 2000 before trusting the function.'],
        flow: [
          {
            title: 'is_leap_year(year)',
            steps: [
              { kind: 'start', text: 'Start with year' },
              { kind: 'decision', text: 'year % 400 == 0?', yes: 'Return True', no: 'Next test' },
              { kind: 'decision', text: 'year % 100 == 0?', yes: 'Return False', no: 'Next test' },
              { kind: 'decision', text: 'year % 4 == 0?', yes: 'Return True', no: 'Return False' },
              { kind: 'end', text: 'End' },
            ],
            plantuml: `@startuml
start
:Input year;
if (year % 400 == 0?) then (yes)
  :return True;
elseif (year % 100 == 0?) then (yes)
  :return False;
elseif (year % 4 == 0?) then (yes)
  :return True;
else (no)
  :return False;
endif
stop
@enduml`,
          },
          {
            title: 'Leap years in a range',
            steps: [
              { kind: 'start', text: 'Start with 1990, 2025' },
              { kind: 'process', text: 'year = 1990' },
              { kind: 'decision', text: 'year <= 2025?', yes: 'Call is_leap_year(year)', no: 'Print the list and count' },
              { kind: 'decision', text: 'is_leap_year(year)?', yes: 'Add year to the list', no: 'Skip' },
              { kind: 'process', text: 'year += 1, back to "year <= 2025?"' },
              { kind: 'end', text: 'End' },
            ],
            plantuml: `@startuml
start
:years = [];
:year = 1990;
while (year <= 2025?) is (yes)
  if (is_leap_year(year)?) then (yes)
    :append year;
  endif
  :year = year + 1;
endwhile (no)
:Print years and len(years);
stop
@enduml`,
          },
        ],
      },
      {
        id: 'cf-flowcharts',
        number: 'Exercise 5',
        title: 'Flowcharts for exercises 1 to 4',
        prompt: ['For all of exercises 1 to 4, design flowcharts.'],
        notes: ['Each of the exercises above carries its flowchart: the steps in standard symbols (oval for start and end, parallelogram for input and output, rectangle for a process, diamond for a decision) and the PlantUML source the notes mention.', 'Paste the PlantUML into plantuml.com or the PlantUML extension of your editor to draw it, then put the image in your PDF.'],
      },
      {
        id: 'cf-functional',
        number: 'Exercise 6',
        title: 'Why functional programming helps',
        prompt: ['Explain the primary advantages of functional programming with examples.'],
        code: 'exercises/cf-functional',
        notes: [],
        written: [
          { heading: 'Predictable', points: ['A pure function depends only on its inputs and changes nothing outside itself, so the same input always gives the same output.'] },
          { heading: 'Reusable and composable', points: ['Functions are values: pass them to map, filter or your own helpers, and chain small steps into a pipeline.'] },
          { heading: 'Easy to test and debug', points: ['No hidden state means a one-line assert can check a function. A bug stays inside the function that has it.'] },
          { heading: 'Safe for parallel work', points: ['With no shared variables being changed, pieces of data can be processed at the same time without interfering; this is why Spark is built on map and reduce.'] },
        ],
      },
    ],
  },
  {
    id: 'textbook',
    title: 'Textbook drills',
    source: 'F. Nelli, Python Data Analytics (Apress, 2018): chapter 3, NumPy, and chapter 4, pandas',
    exercises: [
      {
        id: 'nelli-numpy',
        number: 'Chapter 3',
        title: 'NumPy: views, ufuncs, conditions, joining',
        prompt: ['Work through the chapter sections on copies and views, the matrix product, universal and aggregate functions, conditions and boolean arrays, and joining and splitting arrays.'],
        code: 'exercises/nelli-numpy',
        notes: ['`np.random.default_rng(1).integers(...)` is the newer random API the NumPy documentation now recommends; the exams so far use `np.random.seed` with `randint`. Both are accepted.', 'apply_along_axis runs a function on each row (axis=1) or column (axis=0).'],
      },
      {
        id: 'nelli-pandas',
        number: 'Chapter 4',
        title: 'pandas: alignment, NaN, ranking, MultiIndex',
        prompt: ['Work through the chapter sections on operations between Series, NaN values, reindexing and dropping, sorting and ranking, correlation, and hierarchical indexing.'],
        code: 'exercises/nelli-pandas',
        notes: ['Adding two Series aligns them by label. A label missing from either side gives NaN.', 'unstack moves the inner index level into the columns; stack moves it back.'],
      },
    ],
  },
];
