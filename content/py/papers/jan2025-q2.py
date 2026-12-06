# %% Q2 Simulate the ratings
import numpy as np
import statistics
import matplotlib.pyplot as plt

np.random.seed(2025)
ratings = np.random.randint(1, 6, size=1000)
LABELS = ["awful", "bad", "neutral", "good", "excellent"]

# %% Q2 Functions that process and analyse the feedback
def compute_average(r):
    return float(np.mean(r))

def compute_mode(r):
    return statistics.mode(r.tolist())          # most common value

def compute_median(r):
    return float(np.median(r))

def compute_std(r, sample=False):
    return float(np.std(r, ddof=1 if sample else 0))

def rating_counts(r):
    return {LABELS[k - 1]: int(np.sum(r == k)) for k in range(1, 6)}

def plot_ratings(r):
    plt.figure(figsize=(8, 5))
    plt.hist(r, bins=[0.5, 1.5, 2.5, 3.5, 4.5, 5.5], rwidth=0.85, edgecolor="black")
    plt.xticks([1, 2, 3, 4, 5], LABELS)
    plt.title("Distribution of 1000 customer ratings")
    plt.xlabel("Rating")
    plt.ylabel("Frequency")
    plt.show()

# %% Q2 Results
print("Average            :", round(compute_average(ratings), 3))
print("Mode               :", compute_mode(ratings))
print("Median             :", compute_median(ratings))
print("Std dev population :", round(compute_std(ratings), 4))
print("Std dev sample     :", round(compute_std(ratings, sample=True), 4))
print("Counts             :", rating_counts(ratings))

# %% Q2 Visualise
plot_ratings(ratings)
