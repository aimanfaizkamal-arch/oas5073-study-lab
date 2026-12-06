# %% Ch 3 drill: views, copies and the matrix product
import numpy as np

a = np.arange(1, 10).reshape(3, 3)
view = a[:2, :2]
copy = a[:2, :2].copy()
view[0, 0] = -1
print(a[0, 0], copy[0, 0])                   # the view changed a, the copy did not
print(a * a)                                 # element-wise
print(a.dot(np.eye(3, dtype=int)))           # matrix product with the identity

# %% Ch 3 drill: universal and aggregate functions along an axis
b = np.array([[3.0, 9.0], [4.0, 16.0]])
print(np.sqrt(b))
print(b.sum(), b.sum(axis=0), b.min(axis=1), b.mean())
print(np.apply_along_axis(np.max, axis=1, arr=b))

# %% Ch 3 drill: conditions, joining and splitting
c = np.random.default_rng(1).integers(0, 10, size=8)
print(c, c[c % 2 == 0])
top, bottom = np.vsplit(np.arange(8).reshape(4, 2), 2)
print(np.column_stack([top.ravel(), bottom.ravel()]))
