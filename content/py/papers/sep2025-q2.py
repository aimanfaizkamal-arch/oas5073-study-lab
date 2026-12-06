# %% Q2 Simulate 1000 ratings
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

np.random.seed(100)
ratings = pd.Series(np.random.randint(1, 6, size=1000), name="rating")
LABELS = {1: "awful", 2: "bad", 3: "neutral", 4: "good", 5: "excellent"}

# %% Q2 The five required functions
def calc_average(s):
    return s.mean()

def calc_mode(s):
    return s.mode().tolist()        # a list, because two ratings can tie

def calc_median(s):
    return s.median()

def calc_std(s):
    return s.std()                  # pandas default is the SAMPLE SD (ddof=1)

def plot_histogram(s):
    counts = s.value_counts().sort_index()
    plt.figure(figsize=(8, 5))
    plt.hist(s, bins=np.arange(0.5, 6.5), rwidth=0.8, edgecolor="black")
    plt.xticks(list(LABELS), [f"{k} {v}" for k, v in LABELS.items()])
    for k, c in counts.items():
        plt.text(k, c + 4, str(c), ha="center")
    plt.title("Customer feedback ratings")
    plt.xlabel("Rating")
    plt.ylabel("Frequency")
    plt.show()

# %% Q2 Results
print("Average :", round(calc_average(ratings), 3))
print("Mode    :", calc_mode(ratings), [LABELS[m] for m in calc_mode(ratings)])
print("Median  :", calc_median(ratings))
print("Std dev :", round(calc_std(ratings), 4), "(sample)")
print("Std dev :", round(ratings.std(ddof=0), 4), "(population)")

# %% Q2 Histogram
plot_histogram(ratings)
