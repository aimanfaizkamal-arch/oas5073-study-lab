# %% Lists: ordered and mutable
passenger_line = ["Alice", "Bob", "Charlie", "David", "Eva"]
priority, *rest = passenger_line          # unpacking
print(priority, rest, len(rest))
passenger_line.append("Farid")
passenger_line.remove("Bob")
print(passenger_line, passenger_line[1:3], passenger_line[-1])
print([p.upper() for p in passenger_line if len(p) <= 5])   # comprehension

# %% Tuples: ordered and immutable, ideal for one record
record = ("101", "MOHD", 450.5)
cust_id, name, amount = record
print(name, amount)
try:
    record[2] = 0
except TypeError as e:
    print("TypeError:", e)

# %% Dictionaries: key -> value, keys are unique
employee = {"name": "Alex", "role": "Developer", "salary": 5000, "role": "Manager"}
print(employee)                           # the later "role" replaced the first
employee["salary"] = 5500                 # mutable: change in place
employee["dept"] = "IT"
print(employee.get("bonus", 0), list(employee.keys()))

# %% Counting and sorting with a dictionary
words = "big data big value big volume data".split()
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)
AseanX = {"Malaysia": "Kuala Lumpur", "Indonesia": "Jakarta", "Philipines": "Manila",
          "Brunei": "Bandar Seri Begawan", "Thailand": "Bangkok"}
for country in sorted(AseanX):
    print(f"{country:<11} {AseanX[country]}")

# %% Sets: unique values and fast membership
a = {"python", "numpy", "pandas"}
b = {"pandas", "matplotlib"}
print(sorted(a | b), sorted(a & b), sorted(a - b), "numpy" in a)   # sets have no order; sort to print
print(sorted(set([3, 1, 3, 2, 1])))
