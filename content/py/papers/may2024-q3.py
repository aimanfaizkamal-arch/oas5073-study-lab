# %% Q3 Rebuild the Q1 array (same seed, same marks)
import numpy as np
import pandas as pd

np.random.seed(42)
marks = np.random.randint(0, 101, size=(5, 3))      # rows = students
students = ["Student 1", "Student 2", "Student 3", "Student 4", "Student 5"]
exams = ["Final Exam A", "Final Exam B", "Final Exam C"]

# %% Q3 Convert to a DataFrame: columns = students, rows = final exams
# The array is students x exams, so transpose it (.T) to make exams the rows.
df = pd.DataFrame(marks.T, index=exams, columns=students)
df

# %% Q3 Average grade of each student (down each column, axis=0)
student_avg = df.mean(axis=0).round(2)
student_avg

# %% Q3 Class average for each final exam (across each row, axis=1)
class_avg = df.mean(axis=1).round(2)
class_avg
