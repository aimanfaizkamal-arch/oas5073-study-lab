# %% Q4 Rebuild the final df from Q3
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

np.random.seed(42)
df = pd.DataFrame(np.random.randint(1, 6, size=1000), columns=["Exertion_Zone"])
zone_names = {1: "Recovery", 2: "Aerobic", 3: "Threshold", 4: "Anaerobic", 5: "Max Sprint"}
df["Zone_Label"] = df["Exertion_Zone"].map(zone_names)
df["Risk_Status"] = np.where(df["Exertion_Zone"] >= 4, "High Risk", "Normal")

# %% Q4(a) Count each label first, in zone order
order = list(zone_names.values())
counts = df["Zone_Label"].value_counts().reindex(order)
counts

# %% Q4(a)(b)(c) One 12 x 5 canvas, risk colours, labels, grid, tight layout
high = {"Anaerobic", "Max Sprint"}
colours = ["crimson" if label in high else "steelblue" for label in counts.index]

fig, ax = plt.subplots(figsize=(12, 5))
bars = ax.bar(counts.index, counts.values, color=colours, edgecolor="black")
ax.bar_label(bars)                                     # count on top of each bar

ax.set_title("Training sessions per exertion zone (n = 1000)")
ax.set_xlabel("Exertion zone")
ax.set_ylabel("Number of sessions")
ax.grid(axis="y", linestyle="--", alpha=0.4)           # subtle horizontal grid
ax.set_axisbelow(True)                                 # grid behind the bars
ax.set_ylim(0, counts.max() * 1.25)                    # headroom for the labels and legend

from matplotlib.patches import Patch
ax.legend(handles=[Patch(color="crimson", label="High intensity (zones 4 and 5)"),
                   Patch(color="steelblue", label="Lower intensity (zones 1 to 3)")],
          loc="upper center", ncol=2)

plt.tight_layout()                                     # before show(), not after
plt.show()
