# %% Q2(a) 6 branches x 12 months of sales (RM thousands), reproducible
import numpy as np

np.random.seed(5073)
branches = ["Ipoh", "KL", "Penang", "JB", "Kuching", "KK"]
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
sales = np.random.randint(50, 201, size=(6, 12))      # 50 to 200 inclusive
print(sales.shape)
print(sales[:2])

# %% Q2(b) Totals, best month and above-average months
totals = sales.sum(axis=1)                 # one total per branch (across columns)
best = sales.argmax(axis=1)                # column index of each branch's best month
monthly_mean = sales.mean(axis=0)          # one mean per month (down rows)

for b, total, m in zip(branches, totals, best):
    print(f"{b:<8} total {total:>5}  best month {months[m]}")

above = sales > sales.mean()               # boolean mask, same shape as sales
print("Cells above the overall mean:", above.sum(), "of", sales.size)

# %% Q2(c) UDF: descriptive statistics for any 1D array
def summarise(arr):
    return {
        "mean": round(float(np.mean(arr)), 2),
        "median": float(np.median(arr)),
        "min": int(arr.min()),
        "max": int(arr.max()),
        "sample_sd": round(float(np.std(arr, ddof=1)), 2),
        "range": int(np.ptp(arr)),
    }

summarise(sales[branches.index("Penang")])
