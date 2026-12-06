import type { Answer, Paper, Question } from './types';

const SALES_FIGURE = `sales_data = [
(1, 'Laptop', 1200.00, 50, '2023-06-01'),
(2, 'Smartphone', 800.00, 120, '2023-06-02'),
(3, 'Headphones', 100.00, 300, '2023-06-03'),
(4, 'Tablet', 600.00, 80, '2023-06-04'),
]`;

const ONLINE_RULES =
  'Online open-book final examination, 4 hours. Answer ALL questions. One submission only, in ULearnX, named "your Examination ID_Course Code". Copying from internet sources is prohibited.';

/* Shared answer parts for the feedback question, asked in every sitting. */
function feedbackAnswer(code: string, extra: string[]): Answer {
  return {
    marks: 25,
    prompt: [
      'Write a Python program that simulates the scenario by generating 1000 random numbers between 1 and 5, then process and analyse the feedback by creating functions to:',
      '- calculate the average rating',
      '- calculate the mode of the ratings',
      '- calculate the median of the ratings',
      '- calculate the standard deviation',
      '- plot a histogram of the ratings',
    ],
    approach: [
      'Generate the ratings with `np.random.randint(1, 6, size=1000)`. The stop value 6 is excluded, so the values run from 1 to 5.',
      'Write one small function per task. The question says "creating the following functions", so a single block of loose statements loses the structure marks.',
      'NumPy has no `np.mode()`. Count with `np.unique(r, return_counts=True)` and take the value with the largest count, or use `statistics.mode`.',
      'State which standard deviation you report. `np.std` is the population SD (ddof=0); `np.std(r, ddof=1)` and pandas `.std()` give the sample SD.',
      'Centre the histogram bins on the integers with `bins=np.arange(0.5, 6.5, 1)`, so each rating gets its own bar.',
      ...extra,
    ],
    code,
    marking: [
      ['1000 random integers from 1 to 5, seeded so the output repeats', 5],
      ['Average and median functions return the right values', 5],
      ['Mode function that works (no np.mode)', 4],
      ['Standard deviation function, population or sample stated', 4],
      ['Histogram with one bar per rating, title and both axis labels', 5],
      ['Functions called and results printed with labels', 2],
    ],
    traps: [
      '`randint(1, 5)` never produces a 5. The upper bound is exclusive.',
      '`np.mode(...)` raises AttributeError: the function does not exist.',
      'Ten default bins on five integer values give uneven, gapped bars.',
      'Printing a bare number with no label wastes the presentation marks.',
    ],
  };
}

function retailAnswer(code: string, bullets: string[]): Answer {
  return {
    marks: 25,
    prompt: [
      'A sample Python list of tuples is shown in FIGURE Q4. Develop a Python program to process and analyse the sales data using lists and tuples. Calculate and print:',
      ...bullets.map((b) => `- ${b}`),
    ],
    figure: { caption: 'FIGURE Q4: Sample Retail Data', code: SALES_FIGURE },
    approach: [
      'Unpack each tuple in the loop header: `for pid, name, price, qty, date in sales_data:`. It reads better than `t[1]`, `t[3]` and examiners see you understand the record layout.',
      'Revenue is unit price times quantity, added up per product in a dictionary: `revenue[name] = revenue.get(name, 0) + price * qty`.',
      'Best-selling means the highest TOTAL quantity. Add up repeats of the same product first, then take `max(totals, key=totals.get)`.',
      'Sales volume per day is the sum of quantities on that date. Keep every date that ties for the top, not only the first.',
      'Test the program on a longer list with a repeated product and a repeated date. It proves the aggregation is real, not a coincidence of the four sample rows.',
    ],
    code,
    marking: [
      ['Data kept as a list of tuples, tuples unpacked correctly', 4],
      ['Revenue per product computed and printed for every product', 7],
      ['Best seller found from aggregated quantities', 6],
      ['Day or days with the highest volume, ties handled', 6],
      ['Readable labelled output', 2],
    ],
    traps: [
      '`max(sales_data, key=lambda t: t[3])` finds the biggest single transaction, not the best-selling product once a product repeats.',
      'Turning the data into a DataFrame answers a different question: the paper asks for lists and tuples.',
      'Hard-coding "Headphones" as the answer earns nothing; the program must compute it.',
    ],
  };
}

function numpyMarksAnswer(code: string, prompt: string[], extra: string[] = []): Answer {
  return {
    marks: 25,
    prompt,
    approach: [
      'Use ONE 2D array, rows for students and columns for subjects: `np.random.randint(0, 101, size=(5, 3))`.',
      'The stop of `randint` is excluded, so `101` is what makes 100 possible. "[0-100] inclusive" in the question is testing exactly this.',
      'Seed first with `np.random.seed(...)` so the marker can rerun your notebook and see the same marks.',
      'Print the array and its `.shape` so the structure is visible in your PDF.',
      ...extra,
    ],
    code,
    marking: [
      ['One multi-dimensional array, not several 1D arrays or a list', 7],
      ['Shape matches students x subjects and is explained', 6],
      ['Random integers with the correct inclusive range (stop = 101)', 8],
      ['Output shown: the array, its shape, labels', 4],
    ],
    traps: [
      '`randint(0, 100)` can never give 100.',
      'Three separate arrays, one per subject, ignore "ONE multi-dimensional array".',
      'A Python list of lists is not a NumPy array.',
    ],
  };
}

const may2024: Paper = {
  id: 'may-2024',
  label: 'May 2024',
  sitting: 'Final examination, May 2024 semester',
  date: 'Sunday 11 August 2024',
  time: '2:30 to 6:30 pm, 4 hours',
  submission: `${ONLINE_RULES} Upload ONE PDF file (100 MB at most).`,
  notebook: '/notebooks/oas5073-may-2024.ipynb',
  questions: [
    {
      id: 'may2024-q1',
      number: 'Q1',
      marks: 25,
      title: 'Exam marks in one NumPy array',
      short: 'NumPy 2D marks array',
      topics: ['numpy'],
      stem: ['A class of 5 students took final exam in 3 different subjects. Using Numerical Python (NumPy) array, write Python code fragment to perform the following:'],
      answers: [
        numpyMarksAnswer(
          'papers/may2024-q1',
          [
            '- create ONE (1) multi-dimensional NumPy array to store the marks of the students in all 5 subjects.',
            '- randomly generate the marks for each student in all 5 subjects and store the marks in the NumPy array. The marks should be in the range of [0-100] inclusive.',
          ],
          ['The paper says 3 subjects in the stem and 5 subjects in the bullets. Pick 5 x 3, write one comment saying so, and move on: the examiner marks the method.'],
        ),
      ],
    },
    {
      id: 'may2024-q2',
      number: 'Q2',
      marks: 25,
      title: 'Customer feedback statistics and histogram',
      short: '1000 ratings, stats, histogram',
      topics: ['stats', 'numpy', 'viz', 'functions'],
      stem: ['A company wants to analyze customer feedback, improve customer satisfaction and identify recurring issues. The feedback rating is an integer number scale of 1 to 5 where 1 represents "awful", 2 "bad", 3 "neutral", 4 "good" and 5 "excellent".'],
      answers: [feedbackAnswer('papers/may2024-q2', [])],
    },
    {
      id: 'may2024-q3',
      number: 'Q3',
      marks: 25,
      title: 'From the Q1 array to a DataFrame of averages',
      short: 'Q1 array to DataFrame, averages',
      topics: ['pandas', 'numpy'],
      stem: ['Pandas DataFrame is useful for organizing data into rows and columns making it easy to clean, analyze, and manipulate than NumPy array.'],
      answers: [
        {
          marks: 25,
          prompt: [
            '- Write Python code to convert the NumPy array you have created in Question (Q1) into a Pandas DataFrame, where the column names represent the students, and the row indexes represent the Final Exams.',
            '- Write Python code to get the average grade of each student on each Final Exam.',
            '- Write Python code to get the average of the class for each of the conducted Final Exams.',
          ],
          approach: [
            'Your Q1 array is students x subjects. The question wants students as COLUMNS, so pass the transpose: `pd.DataFrame(marks.T, index=exams, columns=students)`.',
            'Recreate the Q1 array at the top with the same seed. Each answer must run on its own in a fresh kernel.',
            'Average per student is down each column: `df.mean(axis=0)` (the default).',
            'Class average per exam is across each row: `df.mean(axis=1)`.',
          ],
          code: 'papers/may2024-q3',
          marking: [
            ['DataFrame built from the Q1 array, not retyped numbers', 6],
            ['Columns are students and index is the exams (transpose used)', 7],
            ['Average per student with the right axis', 6],
            ['Class average per exam with the right axis', 6],
          ],
          traps: [
            'Forgetting `.T` puts the students on the rows, the opposite of what was asked.',
            'Mixing up axis: axis=0 collapses the rows and gives one value per column.',
            'Using `np.mean(df)` without an axis returns one number for the whole table.',
          ],
        },
      ],
    },
    {
      id: 'may2024-q4',
      number: 'Q4',
      marks: 25,
      title: 'Retail sales with lists and tuples',
      short: 'List of tuples, revenue, best seller',
      topics: ['structures', 'control'],
      stem: ['A retail company wants to analyse their sales data to identify trends and make informed business decisions. The sales data is a list of tuples. Each tuple is one transaction: Product ID (integer), Product name (string), Unit price (float), Quantity sold (integer) and Sales date (string or datetime object).'],
      answers: [
        retailAnswer('papers/may2024-q4', [
          'the total sales revenue for each product',
          'the best-selling product (highest total quantity sold)',
          'the days with the highest sales volume',
        ]),
      ],
    },
  ],
};

const jan2025: Paper = {
  id: 'jan-2025',
  label: 'Jan 2025',
  sitting: 'Final examination, January 2025 semester',
  date: 'Friday 11 April 2025',
  time: '3:00 to 7:00 pm, 4 hours',
  submission: `${ONLINE_RULES} Upload ONE ZIP file holding your answers as a PDF and the Python code files (100 MB at most).`,
  notebook: '/notebooks/oas5073-jan-2025.ipynb',
  questions: [
    {
      id: 'jan2025-q1',
      number: 'Q1',
      marks: 25,
      title: 'Exam scores for 5 students in 3 subjects',
      short: 'NumPy 2D scores array',
      topics: ['numpy'],
      stem: ['Develop a Python code snippet using the NumPy library to manage and process exam scores for a class of 5 students who have taken final exams in 3 different subjects.'],
      answers: [
        numpyMarksAnswer('papers/jan2025-q1', [
          "- Create ONE (1) multi-dimensional NumPy array to efficiently store the exam scores. The array's dimensions should be appropriately sized to reflect this data arrangement.",
          "- Write the NumPy array with random exam scores between 0 and 100 for each student in each subject, simulating realistic performance. Use NumPy's random number functions.",
        ], ['"Appropriately sized" is asking you to justify the shape. Print `.ndim`, `.shape` and `.size` and say in one comment what each axis means.']),
      ],
    },
    {
      id: 'jan2025-q2',
      number: 'Q2',
      marks: 25,
      title: 'Customer feedback statistics and histogram',
      short: '1000 ratings, stats, histogram',
      topics: ['stats', 'numpy', 'viz', 'functions'],
      stem: ['A company aims to evaluate customer feedback to enhance customer satisfaction and identify common problems. The feedback is rated on a scale of 1 to 5 (integer): 1 "awful", 2 "bad", 3 "neutral", 4 "good", 5 "excellent". Compute the average feedback score, determine mode, median, standard deviation of the ratings, and visualise the ratings by plotting a histogram.'],
      answers: [feedbackAnswer('papers/jan2025-q2', ['This version uses the `statistics` module for the mode and reports both standard deviations, so you can see they differ only slightly at n = 1000.'])],
    },
    {
      id: 'jan2025-q3',
      number: 'Q3',
      marks: 25,
      title: 'Q1 scores as a DataFrame, student and class averages',
      short: 'Q1 array to DataFrame, averages',
      topics: ['pandas', 'numpy'],
      stem: ['A Pandas DataFrame is highly effective for structuring data in rows and columns, making it simpler to clean, analyse, and manipulate compared to a NumPy array. Write a Python script for each task.'],
      answers: [
        {
          marks: 25,
          prompt: [
            '- Transform the NumPy array created in Question 1 (Q1) into a Pandas DataFrame, setting the column names as the student names and the row indexes as the Final Exam subjects.',
            '- Find the average score of each student for every Final Exam.',
            '- Calculate the class average for each of the Final Exams conducted.',
          ],
          approach: [
            'Same shape problem as May 2024 Q3: students x subjects in Q1, students as columns here, so transpose.',
            '"Write a Python script for each task" means three separate cells, each with a comment naming the task.',
            '`df.mean()` gives one average per column (student). `df.mean(axis=1)` gives one per row (exam).',
          ],
          code: 'papers/jan2025-q3',
          marking: [
            ['Q1 array reused, DataFrame created with student columns and exam rows', 9],
            ['Average of each student', 8],
            ['Class average of each exam', 8],
          ],
          traps: [
            'Typing the numbers into a new dictionary instead of converting the Q1 array.',
            'Labelling the rows with student names: the question fixes students as columns.',
          ],
        },
      ],
    },
    {
      id: 'jan2025-q4',
      number: 'Q4',
      marks: 25,
      title: 'Retail transactions with lists and tuples',
      short: 'List of tuples, revenue, best seller',
      topics: ['structures', 'control'],
      stem: ['A retail business seeks to examine its sales data to uncover trends and make strategic decisions. The dataset is sales transactions from the past year, organized as a list of tuples: Product ID (integer), Product name (string), Unit price (float), Quantity sold (integer), Sales date (string or datetime object).'],
      answers: [
        retailAnswer('papers/jan2025-q4', [
          'Compute and display the total revenue generated by each product',
          'Identify and print the product with the highest quantity sold',
          'Determine and print the days with the most significant sales volume',
        ]),
      ],
    },
  ],
};

const sep2025: Paper = {
  id: 'sep-2025',
  label: 'Sep 2025',
  sitting: 'Final examination, September 2025 semester',
  date: 'Saturday 6 December 2025',
  time: '2:30 to 6:30 pm, 4 hours',
  submission: `${ONLINE_RULES} Upload ONE PDF file (100 MB at most).`,
  notebook: '/notebooks/oas5073-sep-2025.ipynb',
  questions: [
    {
      id: 'sep2025-q1',
      number: 'Q1',
      marks: 25,
      title: 'Big Data and its Vs, then a basketball NumPy array',
      short: 'Big Data 5 Vs, NumPy 7 x 4 array',
      topics: ['bigdata', 'numpy'],
      stem: [],
      answers: [
        {
          label: 'Q1(a)',
          marks: 10,
          prompt: [
            'In your role as a senior data analyst at a tech company that focuses on cloud-based solutions, you work with large amounts of data from many different sources. You have been asked to give a detailed presentation on Big Data. Define what Big Data means and describe any FIVE (5) of its key "V"s, giving TWO (2) technical examples to show their importance and how they are used in real-life situations.',
          ],
          approach: [
            'Open with a definition that contrasts Big Data with what a single database or spreadsheet can handle.',
            'Give each V a one-line definition, then its examples. Two examples per V is the safe reading of the question.',
            'Make the examples technical: name the system, the data and the number scale (Kafka streams, HDFS, data lakes, sensors), not "social media has lots of data".',
            'This is a written answer: put it in the PDF as prose or a table, not as a code comment.',
          ],
          written: [
            { heading: 'Definition', points: ['Big Data is data whose volume, speed of arrival or variety of formats is beyond what one traditional database server can store and process in reasonable time, so it needs distributed storage and parallel processing (for example Hadoop HDFS with Spark) to turn it into decisions.'] },
            { heading: 'Volume: how much', points: ['The scale of data, from terabytes to petabytes.', 'A cloud provider keeps petabytes of server logs in object storage (S3, Azure Data Lake) and queries them with Spark SQL across hundreds of nodes.', 'An oil and gas operator stores years of seismic survey data, each survey many terabytes, on HDFS for reservoir modelling.'] },
            { heading: 'Velocity: how fast', points: ['The speed at which data arrives and must be processed, often in real time.', 'A card payment network streams transactions through Apache Kafka into a fraud model that must answer in milliseconds before approval.', 'Ride-hailing apps process GPS pings from thousands of drivers every few seconds to match riders and set surge prices.'] },
            { heading: 'Variety: how many forms', points: ['Structured, semi-structured and unstructured data from many sources.', 'A customer 360 platform joins SQL sales tables, JSON clickstream events and call-centre audio transcripts in one data lake.', 'A hospital combines structured lab results with medical images (DICOM) and free-text doctor notes.'] },
            { heading: 'Veracity: how trustworthy', points: ['The accuracy and consistency of the data, including noise, gaps and duplicates.', 'IoT sensors on a pipeline drop readings or spike; a cleaning step flags impossible values before they feed a maintenance model.', 'A bank deduplicates customer records from several branches so one person is not scored as three.'] },
            { heading: 'Value: what it is worth', points: ['The business benefit extracted once the data is analysed.', 'An e-commerce recommender trained on purchase history raises basket size by suggesting related products.', 'Predictive maintenance on turbine vibration data schedules repairs before failure, cutting downtime.'] },
            { heading: 'Others you may name instead', points: ['Variability: meaning and rate change over time (seasonal demand spikes, slang in sentiment analysis).', 'Visualization: presenting huge data so people can act on it (live dashboards).'] },
          ],
          marking: [
            ['Clear definition of Big Data', 2],
            ['Five Vs, each correctly defined', 5],
            ['Technical, real-life examples tied to each V', 3],
          ],
          traps: [
            'Listing five V words with no definitions.',
            'Examples so generic they would fit any V ("companies use big data").',
          ],
        },
        {
          label: 'Q1(b)',
          marks: 15,
          prompt: [
            'A basketball team of 7 players practiced shooting drills from 4 different positions on the court. Using a NumPy array, write Python code fragment to:',
            '- Create ONE (1) multi-dimensional NumPy array to store the success rates of the players from all 4 positions.',
            '- Randomly generate the success rates for each player from all 4 positions and store the values in the NumPy array. The success rates should be in the range of [0-100] inclusive.',
          ],
          approach: [
            'Shape (7, 4): rows are players, columns are positions.',
            '"Inclusive" again: `randint(0, 101, size=(7, 4))`.',
            'If you prefer decimal rates, `uniform(0, 100)` excludes 100 exactly; say so, or stay with integers.',
          ],
          code: 'papers/sep2025-q1b',
          marking: [
            ['One 2D array of shape (7, 4)', 5],
            ['Random values with 0 and 100 both possible', 6],
            ['Output and labels shown', 4],
          ],
          traps: ['Shape (4, 7) is fine only if you say rows are positions; be consistent.', '`randint(0, 100)` excludes 100.'],
        },
      ],
    },
    {
      id: 'sep2025-q2',
      number: 'Q2',
      marks: 25,
      title: 'Customer feedback statistics and histogram',
      short: '1000 ratings, stats, histogram',
      topics: ['stats', 'numpy', 'viz', 'functions'],
      stem: ['A company wants to analyze customer feedback, improve customer satisfaction and identify recurring issues. The feedback rating is an integer number scale of 1 to 5: 1 "awful", 2 "bad", 3 "neutral", 4 "good", 5 "excellent".'],
      answers: [feedbackAnswer('papers/sep2025-q2', ['This version keeps the ratings in a pandas Series. `Series.mode()` returns every tied value, and `Series.std()` is the sample SD by default.'])],
    },
    {
      id: 'sep2025-q3',
      number: 'Q3',
      marks: 25,
      title: 'Monthly product sales: build, slice, highlight, update',
      short: 'Sales DataFrame, loc, iloc, style',
      topics: ['pandas'],
      stem: ['Consider the sample dataset given in the Python code snippet in FIGURE Q3.'],
      answers: [
        {
          label: 'Q3(a)(i) and (ii)',
          marks: 10,
          prompt: [
            '(i) Write a Python code to create a dataframe from the code snippet in FIGURE Q3 with the name sales. [5 marks]',
            '(ii) Write a Python code to get the average sales for each product. [5 marks]',
          ],
          figure: {
            caption: 'FIGURE Q3: Sample Dataset',
            code: "Sales_dict = {'Product1': [87, 96, 70], ' Product2': [100, 87, 90], ' Product3': [94, 77, 90], ' Product4': [100, 81, 82], ' Product5': [83, 65, 85]}",
          },
          approach: [
            'Look closely at the keys: every product after the first starts with a space. `sales.columns.str.strip()` removes it and saves you a KeyError later.',
            'Each product is a column, so the average per product is `sales.mean()`.',
          ],
          code: 'papers/sep2025-q3',
          cells: [1, 2],
          marking: [
            ['DataFrame named sales created from the dictionary', 5],
            ['Average per product (column means)', 5],
          ],
          traps: ["`sales['Product2']` raises KeyError while the key is still ' Product2'."],
        },
        {
          label: 'Q3(a)(iii)',
          marks: 15,
          prompt: [
            'As a data analyst at a retail company, your routine task is to analyze monthly sales data for every quarter in a calendar year. Based on your answer to part (a)(i), write Python code to:',
            '- display the current sales data',
            "- change the row labels to 'JAN', 'FEB', and 'MAR', then display the updated sales data",
            '- show the sales data for the first product',
            '- display the sales data for January',
            '- display the sales data from January to March',
            '- show the sales data for the first two months',
            '- display the sales data for the first and third months, and only the first three products',
            '- highlight the grades that are 90 or above',
            '- highlight the sales data that is between 80 and 89',
            '- update the sales figure in the second month for the third product to 87 and display the updated sales data',
          ],
          approach: [
            'Ten tasks, ten cells, each with the task as a comment. The code above runs them in order.',
            '`.loc` takes labels and INCLUDES the end of a slice (`JAN:MAR` gives three rows). `.iloc` takes positions and EXCLUDES the end (`:2` gives two rows).',
            'Highlighting is the Styler: `sales.style.map(fn)`, where fn returns a CSS string for each cell. On pandas older than 2.1 the method is called `applymap`.',
            'Update one cell with `sales.iloc[1, 2] = 87` or `sales.loc["FEB", "Product3"] = 87`. Never chain two indexers (`sales["Product3"]["FEB"] = 87`).',
          ],
          code: 'papers/sep2025-q3',
          cells: [3, 12],
          marking: [
            ['Display, relabel and select the first product', 4],
            ['January, January to March and first two months, right indexer each', 4],
            ['Rows 1 and 3 with the first three columns', 2],
            ['Both highlight rules with the Styler', 3],
            ['Single-cell update shown in the table', 2],
          ],
          traps: [
            '`sales.iloc[0:3]` and `sales.loc["JAN":"MAR"]` both give three rows, for different reasons. Know which rule you rely on.',
            'Chained assignment updates a copy and pandas warns you, while the table stays unchanged.',
            'The question says "grades" in the highlight task; it means the sales figures. Do not go looking for a grades column.',
          ],
        },
      ],
    },
    {
      id: 'sep2025-q4',
      number: 'Q4',
      marks: 25,
      title: 'ShopSmart Retail with lists and tuples',
      short: 'List of tuples, revenue, best seller',
      topics: ['structures', 'control', 'functions'],
      stem: ['ShopSmart Retail Ltd. sells electronic products through physical outlets and an online platform. Management wants to analyze a year of sales transactions to identify trends, understand purchasing behaviour, and plan. The dataset is a list of tuples, one per sales transaction.'],
      answers: [
        retailAnswer('papers/sep2025-q4', [
          'the total sales revenue for each product',
          'the best-selling product (highest total quantity sold)',
          'the days with the highest sales volume',
        ]),
      ],
    },
  ],
};

const may2026: Paper = {
  id: 'may-2026',
  label: 'May 2026',
  sitting: 'Final examination, May 2026 semester',
  date: 'Sunday 16 August 2026',
  time: '2:30 to 6:30 pm, 4 hours',
  submission: `${ONLINE_RULES} Upload ONE ZIP file holding ONE PDF file and ONE Jupyter Notebook file. Put the question number as a comment before the code in the notebook.`,
  notebook: '/notebooks/oas5073-may-2026.ipynb',
  note: 'The newest paper, and the first to change two of the four slots: a text pipeline replaced the NumPy marks array, and a Matplotlib chart replaced the retail tuples.',
  questions: [
    {
      id: 'may2026-q1',
      number: 'Q1',
      marks: 25,
      title: 'A data ingestion pipeline from one raw string',
      short: 'Parse a string into tuples',
      topics: ['basics', 'structures', 'control'],
      stem: [
        'You are a Data Analyst at a data consultancy firm, building a data ingestion pipeline for raw, comma-separated customer transaction records stored as a single string:',
        '`"101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67"`',
      ],
      answers: [
        {
          label: 'Q1(a)',
          marks: 20,
          prompt: [
            "Each comma-separated segment holds a customer's ID, Name and Amount Spent separated by hyphens. Write a complete Python script using appropriate built-in data types and control flows to parse this raw text. Clean and standardize the dataset by capitalizing all customer names, converting numerical expenditures to floats, and store each processed record in an immutable data type. Aggregate the records into a single mutable collection, so that your script outputs exactly:",
            "`[('101', 'MOHD', 450.5), ('102', 'ABDUL', 1200.0), ('103', 'LEE', 89.99), (' 104', 'BABU', 665.67)]`",
          ],
          approach: [
            'Split twice: `raw.split(",")` gives one segment per customer, then `segment.split("-")` gives the three fields.',
            '"Immutable data type" is a tuple. "Single mutable collection" is a list. Name both in a comment, because the marks are for knowing why.',
            'The expected output shows MOHD, not Mohd, so use `.upper()`. `.capitalize()` would give Mohd and miss the "exact" output.',
            'Keep the ID as a string, as the expected output shows quotes around it. Convert only the amount with `float()`.',
            '`pprint` prints the list one record per line, the same layout as the paper.',
          ],
          code: 'papers/may2026-q1',
          cells: [1, 2],
          marking: [
            ['Split on commas, then hyphens, inside a loop', 5],
            ['Names upper-cased, amounts converted to float, IDs kept as strings', 6],
            ['Each record stored as a tuple', 4],
            ['Records collected in a list and printed in the required form', 5],
          ],
          traps: [
            "The paper shows `' 104'` with a leading space. That is most likely a typo; the raw string has no space before 104. Strip it, and add one comment saying you noticed.",
            '`float("450.50")` prints as 450.5. That is correct and matches the expected output.',
            'Building a dictionary of customers is not what was asked: the structure is a list of tuples.',
          ],
        },
        {
          label: 'Q1(b)',
          marks: 5,
          prompt: ['By making use of the list generated in part 1 (a), write code snippet that iterates through the list to compute and display the total amount spent by all the customers.'],
          approach: ['The question says "iterates", so show a for loop with an accumulator. `sum(...)` alone may lose the loop marks.', 'Format the total to two decimals.'],
          code: 'papers/may2026-q1',
          cells: [3, 3],
          marking: [['Loop over the list of tuples with an accumulator', 3], ['Correct total displayed (2406.16)', 2]],
          traps: ['Re-parsing the raw string instead of using the list from (a).'],
        },
      ],
    },
    {
      id: 'may2026-q2',
      number: 'Q2',
      marks: 25,
      title: 'GPS training zones: seeded array and a statistics UDF',
      short: '1000 zones, seed, stats UDF',
      topics: ['numpy', 'stats', 'functions'],
      stem: [
        'A professional football club tracks High-Speed Running (HSR) distance with wearable GPS and classifies it into exertion zones 1 to 5:',
        '- 1 Recovery Zone (0 to 100 m)',
        '- 2 Aerobic Conditioning Zone (101 to 250 m)',
        '- 3 Threshold Exertion Zone (251 to 400 m)',
        '- 4 Anaerobic Power Zone (401 to 600 m)',
        '- 5 Maximal Sprint Intensity Zone (above 600 m)',
      ],
      answers: [
        {
          label: 'Q2(a)(i)',
          marks: 5,
          prompt: ['Configure a reproducible random seed and generate a 1D NumPy array containing 1,000 random training intensity zones represented as integers between 1 and 5 (inclusive).'],
          approach: ['`np.random.seed(42)` then `np.random.randint(1, 6, size=1000)`.', 'Print the shape, min and max to prove 1D, 1000 values, 1 to 5.'],
          code: 'papers/may2026-q2',
          cells: [1, 1],
          marking: [['Seed set before generating', 2], ['1D array of 1000 integers from 1 to 5', 3]],
          traps: ['Seeding after the random call does not make that call reproducible.'],
        },
        {
          label: 'Q2(a)(ii)',
          marks: 20,
          prompt: [
            'Create a User Defined Function (UDF) that accepts the NumPy array and calculates the primary descriptive statistics. It must compute and print:',
            '- the average (mean) training intensity zone',
            '- the mode (the most frequent training zone hit by players)',
            '- the median training zone',
            '- the sample standard deviation of the data, to measure workload variations',
          ],
          approach: [
            'ONE function this time (a UDF), which takes the array as its parameter. Do not read the global variable inside it.',
            '"Sample standard deviation" is explicit: `np.std(arr, ddof=1)`. Plain `np.std` is the population SD and loses marks here.',
            'Return the values as well as printing them, so the function is reusable.',
          ],
          code: 'papers/may2026-q2',
          cells: [2, 3],
          marking: [
            ['A UDF with a parameter, called on the array', 4],
            ['Mean and median correct', 5],
            ['Mode computed correctly', 5],
            ['Sample SD with ddof=1', 4],
            ['Labelled printed output', 2],
          ],
          traps: ['`np.std(arr)` is ddof=0, the population SD.', '`np.mode` does not exist.'],
        },
      ],
    },
    {
      id: 'may2026-q3',
      number: 'Q3',
      marks: 25,
      title: 'Zones DataFrame: map labels, flag risk, filter',
      short: 'map, np.where, filter',
      topics: ['pandas', 'numpy'],
      stem: ['A Pandas DataFrame is highly effective for structuring data in the form of tables. Use the Pandas library for these data manipulation tasks.'],
      answers: [
        {
          label: 'Q3(a)',
          marks: 5,
          prompt: ['Referring to your solution in Q2 (a)(i), convert the 1D NumPy array of 1,000 intensity zones into a Pandas DataFrame named df. Name the initial column Exertion_Zone.'],
          approach: ['`pd.DataFrame(zones, columns=["Exertion_Zone"])`. Rebuild the array with the same seed at the top so the cell runs alone.'],
          code: 'papers/may2026-q3',
          cells: [1, 2],
          marking: [['DataFrame named df with column Exertion_Zone', 5]],
          traps: ['`pd.DataFrame(zones, columns="Exertion_Zone")` fails: columns must be a list.'],
        },
        {
          label: 'Q3(b)',
          marks: 16,
          prompt: [
            '(i) Zone_Label: create this text column by mapping the integer values in Exertion_Zone to their descriptions using a Python dictionary: 1 "Recovery", 2 "Aerobic", 3 "Threshold", 4 "Anaerobic", 5 "Max Sprint". [10 marks]',
            '(ii) Risk_Status: if Exertion_Zone is 4 or 5, set "High Risk"; for zones 1, 2 or 3, set "Normal". [6 marks]',
          ],
          approach: [
            'The question says "using a Python dictionary", so the marks are for `.map(dict)`. Keep the keys as integers, the same type as the column.',
            'Two outcomes from one condition is exactly `np.where(condition, value_if_true, value_if_false)`.',
          ],
          code: 'papers/may2026-q3',
          cells: [3, 4],
          marking: [['Dictionary defined and applied with map', 10], ['Risk_Status from a vectorised condition', 6]],
          traps: [
            'String keys like `{"1": "Recovery"}` against an integer column give a column full of NaN.',
            'A Python `if` on the whole column raises "The truth value of a Series is ambiguous".',
          ],
        },
        {
          label: 'Q3(c)',
          marks: 4,
          prompt: ['Filter the DataFrame to extract only the rows where Risk_Status is "High Risk". Store this subset in a new DataFrame called high_intensity_df. Calculate and print the total count of high-risk sessions and display the first 10 rows of high_intensity_df.'],
          approach: ['Boolean mask: `df[df["Risk_Status"] == "High Risk"]`.', '`len(...)` for the count, `.head(10)` for the rows.'],
          code: 'papers/may2026-q3',
          cells: [5, 5],
          marking: [['Filtered DataFrame with the right name', 2], ['Count printed and first 10 rows shown', 2]],
          traps: ['`.head()` with no number shows 5 rows, not 10.'],
        },
      ],
    },
    {
      id: 'may2026-q4',
      number: 'Q4',
      marks: 25,
      title: 'A colour-coded bar chart of training zones',
      short: 'Matplotlib bar chart, risk colours',
      topics: ['viz', 'pandas'],
      stem: ['Data visualization transforms raw numerical summaries into graphical insights for fast decision-making. Using the final processed DataFrame (df) from Q3, use Matplotlib to build a structured visualization.'],
      answers: [
        {
          label: 'Q4(a), (b) and (c)',
          marks: 25,
          prompt: [
            '(a) Create a single figure canvas with appropriate dimensions (e.g. 12 x 5 inches). Construct a bar chart of the total count (frequency) of sessions for each distinct Zone_Label. Hint: aggregate or count the occurrences of each label first. [10 marks]',
            '(b) Colour-code the bars by risk profile: high-intensity zones (Anaerobic and Max Sprint) in one colour, lower-intensity zones (Recovery, Aerobic, Threshold) in a different colour. [10 marks]',
            '(c) Apply a chart title, distinct axis labels and a subtle horizontal background grid. Use explicit layout adjustments to prevent labels or axes being cut off before rendering the final plot. [5 marks]',
          ],
          approach: [
            'Count first: `df["Zone_Label"].value_counts()`. Reindex it into zone order so the bars read from Recovery to Max Sprint, not by frequency.',
            'Build the colour list with a comprehension over the labels, then pass `color=colours` to `bar`.',
            '`ax.grid(axis="y", alpha=0.4)` is the subtle horizontal grid; `ax.set_axisbelow(True)` keeps it behind the bars.',
            '`plt.tight_layout()` is the explicit layout adjustment, and it must come BEFORE `plt.show()`.',
            'A legend explaining the two colours is not required, but it makes the colour rule readable and costs one line.',
          ],
          code: 'papers/may2026-q4',
          marking: [
            ['Canvas sized with figsize (12, 5)', 2],
            ['Counts aggregated, bar per label', 8],
            ['Conditional colours for high and lower intensity', 10],
            ['Title, axis labels, subtle horizontal grid', 3],
            ['tight_layout before show', 2],
          ],
          traps: [
            '`plt.bar(df["Zone_Label"], df["Exertion_Zone"])` plots 1000 raw rows, not frequencies.',
            '`tight_layout()` after `show()` does nothing to the chart you already rendered.',
            '`plt.grid(True)` draws vertical lines too; the question asks for horizontal.',
          ],
        },
      ],
    },
  ],
};

export const practicePaper: Paper = {
  id: 'practice',
  label: 'Practice',
  sitting: 'Practice paper written for this study lab',
  date: 'Not a UTP paper',
  time: '4 hours, the same as the real sitting',
  submission: 'Work in a Jupyter notebook, one cell per part, with the question number as a comment. Then compare with the model answer.',
  notebook: '/notebooks/oas5073-practice-paper.ipynb',
  practice: true,
  note: 'Written from the slot pattern of the four real papers, with new scenarios. It adds the syllabus items no paper has examined yet: reading a CSV file, groupby and subplots.',
  questions: [
    {
      id: 'mock-q1',
      number: 'Q1',
      marks: 25,
      title: 'A sensor log pipeline with a bad record',
      short: 'Parse a log, skip bad records',
      topics: ['basics', 'structures', 'control'],
      stem: [
        'A facilities team receives temperature readings from five sensors as one string. Records are separated by semicolons and fields by a vertical bar: sensor ID, city, temperature in Celsius.',
        '`"S01|ipoh|31.5;S02|kuala lumpur|33.2;S03|seri iskandar|n/a;S04|penang|29.8;S05|kota bharu|30.4"`',
      ],
      answers: [
        {
          label: 'Q1(a)',
          marks: 15,
          prompt: ['(a) Parse the string into a list of tuples (sensor, city, temperature). Write city names in title case and temperatures as floats. A reading that cannot be converted must be skipped and its sensor ID reported, without stopping the program.'],
          approach: ['Two splits, as in May 2026 Q1.', 'Wrap the `float()` call in `try` / `except ValueError` so "n/a" is skipped, not fatal.', '`.title()` gives Kuala Lumpur; `.capitalize()` would give Kuala lumpur.'],
          code: 'mock/mock-q1',
          cells: [1, 1],
          marking: [['Correct splitting in a loop', 4], ['Title case and float conversion', 4], ['Tuples in a list', 3], ['Bad record skipped with try/except and reported', 4]],
          traps: ['A bare `except:` hides real bugs. Catch `ValueError` only.'],
        },
        {
          label: 'Q1(b)',
          marks: 10,
          prompt: ['(b) Using the list from (a), find the hottest city with a loop (no max), the average temperature of valid readings, and the cities above that average.'],
          approach: ['Track the hottest record in a variable as you loop.', 'Average is total divided by the number of VALID readings (4, not 5).'],
          code: 'mock/mock-q1',
          cells: [2, 2],
          marking: [['Hottest found with a loop', 4], ['Average over valid readings', 3], ['Above-average cities listed', 3]],
          traps: ['Dividing by 5 counts the rejected reading.'],
        },
      ],
    },
    {
      id: 'mock-q2',
      number: 'Q2',
      marks: 25,
      title: 'Branch sales across a year in NumPy',
      short: 'NumPy 6 x 12, axis, masks, UDF',
      topics: ['numpy', 'stats', 'functions'],
      stem: ['A retailer has 6 branches. Simulate one year of monthly sales (RM thousands) and analyse it with NumPy.'],
      answers: [
        {
          label: 'Q2(a) to (c)',
          marks: 25,
          prompt: [
            '(a) With a reproducible seed, create ONE 2D array of shape (6, 12) of integer sales between 50 and 200 inclusive. [5 marks]',
            '(b) Print each branch total, each branch\'s best month by name, and how many cells exceed the overall mean. [10 marks]',
            '(c) Write a UDF that returns the mean, median, minimum, maximum, sample standard deviation and range of any 1D array, and call it on one branch. [10 marks]',
          ],
          approach: ['`randint(50, 201, size=(6, 12))`.', 'axis=1 for per-branch results (across the months). `argmax(axis=1)` returns a column index; map it to a month name.', 'A boolean mask `sales > sales.mean()` summed with `.sum()` counts the True cells.', '`np.ptp` is the range (max minus min).'],
          code: 'mock/mock-q2',
          marking: [['Seeded (6, 12) array, inclusive range', 5], ['Totals, best months and mask count with correct axes', 10], ['UDF returns six statistics, sample SD with ddof=1', 10]],
          traps: ['axis=0 here gives one value per MONTH, not per branch.'],
        },
      ],
    },
    {
      id: 'mock-q3',
      number: 'Q3',
      marks: 25,
      title: 'Orders from a CSV file: clean, enrich, group',
      short: 'read_csv, fillna, groupby',
      topics: ['pandas'],
      stem: ['An electronics chain exports its orders to orders.csv with columns order_id, branch, category, amount and rating. Two ratings are missing.'],
      answers: [
        {
          label: 'Q3(a) to (f)',
          marks: 25,
          prompt: [
            '(a) Read the CSV into a DataFrame and show its structure. [3 marks]',
            '(b) Fill the missing ratings with the median rating and make the column integer. [4 marks]',
            '(c) Add region from a dictionary (Ipoh and Penang are North, KL is Central) and tier: Premium when amount is 3000 or more, otherwise Standard. [6 marks]',
            '(d) Show North-region orders rated 4 or above. [4 marks]',
            '(e) For each branch, give the order count, total and mean amount, sorted by total. [5 marks]',
            '(f) Save the cleaned table without the index. [3 marks]',
          ],
          approach: ['The model answer writes the CSV first so it runs anywhere; in the exam you would be given the file.', '`df.info()` shows columns, types and non-null counts in one call.', 'Combine filters with `&` and brackets around each condition.', '`groupby("branch")["amount"].agg(["count", "sum", "mean"])`.'],
          code: 'mock/mock-q3',
          marking: [['read_csv and info', 3], ['fillna with the median, astype(int)', 4], ['map and np.where columns', 6], ['Two-condition filter', 4], ['groupby with three aggregates, sorted', 5], ['to_csv with index=False', 3]],
          traps: ['`and` between two Series raises ValueError; use `&`.', '`astype(int)` before filling the NaN raises an error.'],
        },
      ],
    },
    {
      id: 'mock-q4',
      number: 'Q4',
      marks: 25,
      title: 'Two charts on one canvas',
      short: 'subplots, line and bar, savefig',
      topics: ['viz', 'numpy'],
      stem: ['Using the Q2 array, compare Ipoh and KL against a monthly target of 120.'],
      answers: [
        {
          label: 'Q4(a) to (c)',
          marks: 25,
          prompt: [
            '(a) On one 13 x 5 canvas with two subplots, draw a line chart of Ipoh and KL by month with markers, a dashed target line and a legend. [10 marks]',
            '(b) In the second subplot, draw Ipoh as bars: green when on or above target, red when below. [10 marks]',
            '(c) Title and label both charts, add a light grid, fix the layout and save the figure as a PNG at 150 dpi. [5 marks]',
          ],
          approach: ['`fig, (left, right) = plt.subplots(1, 2, figsize=(13, 5))`.', '`axhline` draws the target across a chart.', 'Save before show: `plt.savefig(...)` then `plt.show()`.'],
          code: 'mock/mock-q4',
          marking: [['Two subplots on one canvas', 3], ['Line chart with markers, target and legend', 7], ['Conditional bar colours', 10], ['Titles, labels, grid, tight_layout, savefig', 5]],
          traps: ['Saving after `show()` can write an empty image.'],
        },
      ],
    },
  ],
};

export const papers: Paper[] = [may2026, sep2025, jan2025, may2024];
export const allPapers: Paper[] = [...papers, practicePaper];

export function findQuestion(id: string): { paper: Paper; question: Question } | undefined {
  for (const paper of allPapers) {
    const question = paper.questions.find((q) => q.id === id);
    if (question) return { paper, question };
  }
  return undefined;
}

/** The pattern table: oldest sitting on the left, as the eye reads time. */
export const patternOrder: Paper[] = [may2024, jan2025, sep2025, may2026];

export const slotReadings: Record<string, string> = {
  Q1: 'A NumPy 2D array three times; a text pipeline last time. Prepare both, plus a short Big Data answer.',
  Q2: 'The same 1000-ratings statistics question in all four sittings. Sample SD and a UDF were added in 2026.',
  Q3: 'Always Pandas, built from your own Q1 or Q2 data: axis means, loc and iloc, map and np.where.',
  Q4: 'Retail tuples three times, then a Matplotlib chart. Be ready to aggregate with a dictionary and to plot counts.',
};
