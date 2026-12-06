# %% Q3 Rebuild the Q2(a)(i) array
import numpy as np
import pandas as pd

np.random.seed(42)
zones = np.random.randint(1, 6, size=1000)

# %% Q3(a) Convert the 1D array into a DataFrame named df
df = pd.DataFrame(zones, columns=["Exertion_Zone"])
df.head()

# %% Q3(b)(i) Zone_Label from a dictionary with .map()
zone_names = {1: "Recovery", 2: "Aerobic", 3: "Threshold", 4: "Anaerobic", 5: "Max Sprint"}
df["Zone_Label"] = df["Exertion_Zone"].map(zone_names)
df.head()

# %% Q3(b)(ii) Risk_Status from a conditional rule
df["Risk_Status"] = np.where(df["Exertion_Zone"] >= 4, "High Risk", "Normal")
df.head()

# %% Q3(c) Filter the high-risk sessions
high_intensity_df = df[df["Risk_Status"] == "High Risk"]
print("Total high-risk sessions:", len(high_intensity_df))
high_intensity_df.head(10)
