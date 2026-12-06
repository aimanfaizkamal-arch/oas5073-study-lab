# %% Exercise 6: keys and values with the keys in alphabetical order
AseanX = {"Malaysia": "Kuala Lumpur", "Indonesia": "Jakarta", "Philipines": "Manila",
          "Brunei": "Bandar Seri Begawan", "Thailand": "Bangkok"}

for country in sorted(AseanX.keys()):
    print(f"{country:<12}: {AseanX[country]}")

# %% The same with sorted(items) and a new ordered dictionary
ordered = dict(sorted(AseanX.items()))
print(ordered)
