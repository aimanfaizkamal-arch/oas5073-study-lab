# %% Ch 4 drill: Series alignment creates NaN where labels do not match
import numpy as np
import pandas as pd

s1 = pd.Series([3, 5, 7], index=["white", "red", "blue"])
s2 = pd.Series([2, 4], index=["red", "yellow"])
total = s1 + s2
print(total)
print(total.dropna())
print(total.fillna(0))

# %% Ch 4 drill: reindex, drop, sort and rank
frame = pd.DataFrame({"ball": [0, 4, 8], "pen": [1, 5, 9], "mug": [2, 6, 10]},
                     index=["red", "blue", "white"])
print(frame.drop("blue"))
print(frame.sort_index())
print(frame["mug"].rank(ascending=False))
frame.reindex(["white", "red", "green"])

# %% Ch 4 drill: statistics, correlation and transposition
print(frame.describe().loc[["mean", "std"]])
print(frame.corr().round(2))
frame.T

# %% Ch 4 drill: hierarchical index with stack and unstack
mser = pd.Series([0, 1, 2, 3, 4, 5], index=[["white", "white", "blue", "blue", "red", "red"],
                                       ["up", "down", "up", "down", "up", "down"]])
print(mser["white"])
mser.unstack()
