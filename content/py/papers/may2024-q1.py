# %% Q1 Set up the labels
# The paper says "3 different subjects" and later "all 5 subjects".
# Read it as 5 students x 3 subjects and state that assumption in your answer.
import numpy as np

students = ["Student 1", "Student 2", "Student 3", "Student 4", "Student 5"]
subjects = ["Subject A", "Subject B", "Subject C"]

# %% Q1 Create ONE 2D array and fill it with random marks
np.random.seed(42)                                  # same marks every run
marks = np.random.randint(0, 101, size=(5, 3))      # 101: the upper bound is excluded
print(marks)
print("Shape:", marks.shape, "(rows = students, columns = subjects)")
print("Lowest:", marks.min(), " Highest:", marks.max())

# %% Q1 Show each student's marks with labels
for name, row in zip(students, marks):
    print(f"{name}: {dict(zip(subjects, row.tolist()))}")
