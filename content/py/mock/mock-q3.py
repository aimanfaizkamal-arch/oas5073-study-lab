# %% Q3(a) Write a CSV file, then read it back with Pandas
import numpy as np
import pandas as pd

csv_text = """order_id,branch,category,amount,rating
1001,Ipoh,Laptop,4200,5
1002,KL,Phone,2100,4
1003,Penang,Laptop,3900,
1004,KL,Tablet,1500,3
1005,Ipoh,Phone,1950,2
1006,Penang,Tablet,1600,4
1007,KL,Laptop,4500,5
1008,Ipoh,Tablet,1450,
"""
with open("orders.csv", "w") as f:
    f.write(csv_text)

orders = pd.read_csv("orders.csv")
orders.info()

# %% Q3(b) Clean: fill the missing ratings with the median rating
print("Missing before:", orders["rating"].isna().sum())
orders["rating"] = orders["rating"].fillna(orders["rating"].median()).astype(int)
print("Missing after :", orders["rating"].isna().sum())

# %% Q3(c) New columns with map() and np.where()
region = {"Ipoh": "North", "Penang": "North", "KL": "Central"}
orders["region"] = orders["branch"].map(region)
orders["tier"] = np.where(orders["amount"] >= 3000, "Premium", "Standard")
orders

# %% Q3(d) Filter with two conditions (brackets and &)
orders[(orders["region"] == "North") & (orders["rating"] >= 4)]

# %% Q3(e) Group, aggregate and sort
summary = (orders.groupby("branch")["amount"]
           .agg(["count", "sum", "mean"])
           .round(2)
           .sort_values("sum", ascending=False))
summary

# %% Q3(f) Save the cleaned table for the report
orders.to_csv("orders_clean.csv", index=False)
print(open("orders_clean.csv").read().splitlines()[:3])
