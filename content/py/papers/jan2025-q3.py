# %% Q3 Task 1: transform the Q1 array into a DataFrame
import numpy as np
import pandas as pd

np.random.seed(7)
scores = np.random.randint(0, 101, size=(5, 3))     # the Q1 array: students x subjects

students = ["Student 1", "Student 2", "Student 3", "Student 4", "Student 5"]
finals = ["Final Exam 1", "Final Exam 2", "Final Exam 3"]

# students must become the columns, exams the rows: transpose first
df = pd.DataFrame(scores.T, index=finals, columns=students)
df

# %% Q3 Task 2: average score of each student across the final exams
each_student = df.mean()          # axis=0 is the default: one value per column
each_student.round(2)

# %% Q3 Task 3: class average for each final exam
each_exam = df.mean(axis=1)       # one value per row
each_exam.round(2)
