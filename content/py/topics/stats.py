# %% The four statistics every Q2 asks for
import numpy as np
import statistics

np.random.seed(1)
r = np.random.randint(1, 6, size=20)
print(r)
print("mean  :", np.mean(r))
print("median:", np.median(r))

values, counts = np.unique(r, return_counts=True)
print("counts:", dict(zip(values.tolist(), counts.tolist())))
print("mode  :", values[np.argmax(counts)])           # NumPy has no np.mode()
print("mode  :", statistics.mode(r.tolist()))         # standard library
print("mode  :", np.bincount(r).argmax())            # works for non-negative ints

# %% Population vs sample standard deviation
print("population SD (ddof=0):", round(np.std(r), 4))
print("sample SD     (ddof=1):", round(np.std(r, ddof=1), 4))
print("statistics.stdev      :", round(statistics.stdev(r.tolist()), 4))   # sample
print("statistics.pstdev     :", round(statistics.pstdev(r.tolist()), 4))  # population

# %% Ties: more than one mode
tied = np.array([1, 1, 2, 2, 3])
vals, cnts = np.unique(tied, return_counts=True)
print("all modes:", vals[cnts == cnts.max()])
print("statistics.multimode:", statistics.multimode(tied.tolist()))

# %% Spread and position
print("variance (sample):", round(np.var(r, ddof=1), 4))
print("range            :", np.ptp(r))
print("quartiles        :", np.percentile(r, [25, 50, 75]))
