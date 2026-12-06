# %% Exercise 4: tuple (immutable) vs dictionary (mutable)
point = (3.1390, 101.6869)                 # latitude, longitude
config = {"lat": 3.1390, "lon": 101.6869}

config["lat"] = 0.0                        # allowed
print(config)

try:
    point[0] = 0.0                         # not allowed
except TypeError as e:
    print("TypeError:", e)

# Tuples can be dictionary keys because they cannot change; lists cannot
distances = {("KL", "Ipoh"): 205, ("Ipoh", "Penang"): 165}
print(distances[("KL", "Ipoh")])
try:
    {["KL", "Ipoh"]: 205}
except TypeError as e:
    print("TypeError:", e)
