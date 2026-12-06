# %% Q1 One multi-dimensional array: 5 students (rows) x 3 subjects (columns)
import numpy as np

np.random.seed(7)
scores = np.random.randint(0, 101, size=(5, 3))   # 0 to 100 inclusive
print(scores)

# %% Q1 Prove the structure fits the data
print("ndim :", scores.ndim)      # 2 dimensions
print("shape:", scores.shape)     # (5 students, 3 subjects)
print("size :", scores.size)      # 15 marks in one array
print("dtype:", scores.dtype)    # int32 on Windows, int64 on Mac and Linux

# %% Q1 A quick read of the scores
print("Each student's total :", scores.sum(axis=1))
print("Each subject's mean  :", scores.mean(axis=0).round(2))
