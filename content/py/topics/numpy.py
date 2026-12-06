# %% Creating arrays
import numpy as np

a = np.array([[1, 2, 3], [4, 5, 6]])
print(a.ndim, a.shape, a.size)
print(np.arange(0, 10, 2), np.linspace(0, 1, 5))
print(np.zeros((2, 3)), np.ones(3), np.full((2, 2), 7), sep="\n")

# %% Random numbers: seed first, and remember randint excludes the stop
np.random.seed(0)
print(np.random.randint(1, 6, size=10))            # integers 1..5
print(np.random.uniform(0, 100, size=3).round(1))  # floats in [0, 100)
print(np.random.normal(70, 10, size=3).round(1))   # mean 70, SD 10
print(np.random.choice(["H", "T"], size=6))

# %% Indexing and slicing a 2D array: [row, column]
m = np.arange(1, 13).reshape(3, 4)
print(m)
print(m[0, 2], m[-1, -1])          # single cells
print(m[1], m[:, 0])               # a row, a column
print(m[:2, 1:3])                  # a block
print(m[m > 6])                    # boolean mask

# %% axis: 0 goes down the rows, 1 goes across the columns
print("column sums:", m.sum(axis=0))
print("row means  :", m.mean(axis=1))
print("max per row at column:", m.argmax(axis=1))

# %% Vectorised maths and broadcasting (no loops)
prices = np.array([1200.0, 800.0, 100.0])
qty = np.array([50, 120, 300])
print(prices * qty)                # element-wise
print(prices * 1.08)               # a scalar broadcasts to every element
print(m - m.mean(axis=0))          # a row of means broadcasts down the rows

# %% * is element-wise, @ (or np.dot) is the matrix product
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A * B)
print(A @ B)

# %% Copies vs views: a slice shares memory
v = m[0]            # a view
c = m[0].copy()     # an independent copy
v[0] = 100
print(m[0, 0], c[0])

# %% Reshape, stack and split
x = np.arange(6)
print(x.reshape(2, 3), x.reshape(-1, 1).shape)
print(np.vstack([x, x * 10]), np.hstack([x, x]), sep="\n")
print(np.split(x, 3))
