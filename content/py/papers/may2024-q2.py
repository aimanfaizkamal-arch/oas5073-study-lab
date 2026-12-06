# %% Q2 Simulate 1000 feedback ratings
import numpy as np
import matplotlib.pyplot as plt

LABELS = {1: "awful", 2: "bad", 3: "neutral", 4: "good", 5: "excellent"}

np.random.seed(42)
ratings = np.random.randint(1, 6, size=1000)   # 1 to 5 inclusive
print("First 10 ratings:", ratings[:10])
print("Count:", ratings.size)

# %% Q2 One function per task
def average_rating(r):
    return np.mean(r)

def mode_rating(r):
    values, counts = np.unique(r, return_counts=True)
    return int(values[np.argmax(counts)])       # the most frequent rating

def median_rating(r):
    return np.median(r)

def std_rating(r):
    return np.std(r)                            # population SD (ddof=0)

def plot_histogram(r):
    plt.figure(figsize=(8, 5))
    plt.hist(r, bins=np.arange(0.5, 6.5, 1), rwidth=0.8, edgecolor="black")
    plt.xticks(range(1, 6), [f"{k}\n{v}" for k, v in LABELS.items()])
    plt.title("Customer feedback ratings (n = 1000)")
    plt.xlabel("Rating")
    plt.ylabel("Number of customers")
    plt.show()

# %% Q2 Call the functions and report
mode = mode_rating(ratings)
print(f"Average rating     : {average_rating(ratings):.2f}")
print(f"Mode rating        : {mode} ({LABELS[mode]})")
print(f"Median rating      : {median_rating(ratings):.1f}")
print(f"Standard deviation : {std_rating(ratings):.4f}")

# %% Q2 Histogram
plot_histogram(ratings)
