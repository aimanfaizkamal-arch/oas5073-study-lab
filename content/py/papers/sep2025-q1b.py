# %% Q1(b) ONE 2D array: 7 players (rows) x 4 court positions (columns)
import numpy as np

players = [f"Player {i}" for i in range(1, 8)]
positions = ["Left wing", "Right wing", "Top of key", "Free throw"]

np.random.seed(11)
success = np.random.randint(0, 101, size=(7, 4))   # [0, 100] inclusive, so stop at 101
print(success)
print("Shape:", success.shape)

# %% Q1(b) Optional: decimal rates that still include 100
rates = np.round(np.random.uniform(0, 100, size=(7, 4)), 1)
rates = np.clip(rates, 0, 100)
print(rates)

# %% Q1(b) A labelled read of the integer array
best_spot = success.argmax(axis=1)                 # column index of each player's best
for name, row, spot in zip(players, success, best_spot):
    print(f"{name}: {row.tolist()}  best from {positions[spot]}")
