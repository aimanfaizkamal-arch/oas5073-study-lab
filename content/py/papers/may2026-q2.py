# %% Q2(a)(i) Reproducible seed and 1000 zones from 1 to 5
import numpy as np

np.random.seed(42)
zones = np.random.randint(1, 6, size=1000)     # 6 is excluded, so 1..5
print(zones[:20])
print("Shape:", zones.shape, " Min:", zones.min(), " Max:", zones.max())

# %% Q2(a)(ii) UDF for the descriptive statistics
def describe_zones(arr):
    """Print the mean, mode, median and sample SD of a 1D array of zones."""
    mean = np.mean(arr)
    values, counts = np.unique(arr, return_counts=True)
    mode = values[np.argmax(counts)]
    median = np.median(arr)
    sample_sd = np.std(arr, ddof=1)            # sample SD divides by n - 1

    print(f"Mean training intensity zone : {mean:.3f}")
    print(f"Mode (most frequent zone)    : {mode} ({counts.max()} sessions)")
    print(f"Median training zone         : {median}")
    print(f"Sample standard deviation    : {sample_sd:.4f}")
    return {"mean": mean, "mode": int(mode), "median": median, "sd": sample_sd}

stats = describe_zones(zones)

# %% Q2 Check: how many sessions landed in each zone
values, counts = np.unique(zones, return_counts=True)
{int(v): int(c) for v, c in zip(values, counts)}
