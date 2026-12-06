# %% Series and DataFrame
import numpy as np
import pandas as pd

s = pd.Series([87, 96, 70], index=["JAN", "FEB", "MAR"], name="Product1")
print(s)
df = pd.DataFrame({"Product1": [87, 96, 70], "Product2": [100, 87, 90]},
                  index=["JAN", "FEB", "MAR"])
df

# %% From a NumPy array, with labels
arr = np.array([[51, 92], [71, 60], [82, 86]])
pd.DataFrame(arr, index=["A", "B", "C"], columns=["Exam 1", "Exam 2"])

# %% loc uses labels (end included), iloc uses positions (end excluded)
print(df.loc["JAN":"FEB", "Product2"].tolist())
print(df.iloc[0:1, 1].tolist())
print(df.loc["MAR"].tolist(), df["Product1"].tolist())

# %% Boolean filtering: brackets around each condition, & | ~ not and/or
scores = pd.DataFrame({"name": ["Aina", "Ben", "Chong", "Devi"],
                       "zone": [1, 4, 5, 2], "score": [88, 72, 95, 60]})
scores[(scores["zone"] >= 4) & (scores["score"] > 80)]

# %% New columns: map a dictionary, np.where for two outcomes, apply for any rule
scores["label"] = scores["zone"].map({1: "Recovery", 2: "Aerobic", 4: "Anaerobic", 5: "Max Sprint"})
scores["risk"] = np.where(scores["zone"] >= 4, "High Risk", "Normal")
scores["band"] = scores["score"].apply(lambda x: "A" if x >= 90 else "B" if x >= 70 else "C")
scores

# %% Count, group and sort
print(scores["risk"].value_counts())
print(scores.groupby("risk")["score"].mean())
scores.sort_values("score", ascending=False).head(2)

# %% Missing values
t = pd.DataFrame({"x": [1.0, np.nan, 3.0], "y": [np.nan, np.nan, 6.0]})
print(t.isna().sum().to_dict())
print(t.dropna().shape, t.dropna(how="all").shape)
t.fillna(t.mean())

# %% Reading and writing CSV files
scores.to_csv("scores.csv", index=False)
back = pd.read_csv("scores.csv")
print(back.shape)
back.describe()
