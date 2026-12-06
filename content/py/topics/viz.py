# %% The structure of every exam chart
import numpy as np
import matplotlib.pyplot as plt

labels = ["Recovery", "Aerobic", "Threshold", "Anaerobic", "Max Sprint"]
counts = [210, 190, 190, 206, 204]
colours = ["crimson" if l in ("Anaerobic", "Max Sprint") else "steelblue" for l in labels]

fig, ax = plt.subplots(figsize=(8, 4))     # 1. canvas
ax.bar(labels, counts, color=colours)      # 2. the plot
ax.set_title("Sessions per zone")          # 3. title and axis labels
ax.set_xlabel("Zone")
ax.set_ylabel("Sessions")
ax.grid(axis="y", alpha=0.3)               # 4. subtle grid behind the bars
ax.set_axisbelow(True)
plt.tight_layout()                         # 5. layout BEFORE show
plt.show()

# %% Histogram of discrete ratings: centre the bins on the integers
np.random.seed(3)
ratings = np.random.randint(1, 6, size=500)
plt.figure(figsize=(6, 3.5))
plt.hist(ratings, bins=np.arange(0.5, 6.5, 1), rwidth=0.8, edgecolor="black")
plt.xticks(range(1, 6))
plt.title("Ratings histogram")
plt.xlabel("Rating")
plt.ylabel("Frequency")
plt.show()

# %% Line, scatter and pie on one figure with subplots
x = np.arange(1, 13)
y = 100 + 10 * np.sin(x / 2)
fig, axes = plt.subplots(1, 3, figsize=(12, 3.5))
axes[0].plot(x, y, marker="o")
axes[0].set_title("Line: a trend over time")
axes[1].scatter(np.random.rand(30), np.random.rand(30))
axes[1].set_title("Scatter: two variables")
axes[2].pie([45, 30, 25], labels=["Laptop", "Phone", "Tablet"], autopct="%1.0f%%")
axes[2].set_title("Pie: parts of a whole")
plt.tight_layout()
plt.show()

# %% Pandas can plot directly
import pandas as pd
df = pd.DataFrame({"month": ["Jan", "Feb", "Mar"], "sales": [87, 96, 70]})
ax = df.plot(x="month", y="sales", kind="bar", legend=False, figsize=(5, 3), title="Sales")
ax.set_ylabel("Units")
plt.tight_layout()
plt.show()
