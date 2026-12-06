# %% Advantage 1: pure functions give the same output for the same input
def add_tax(price, rate=0.08):
    return round(price * (1 + rate), 2)      # reads nothing outside, changes nothing

print(add_tax(100), add_tax(100))            # always 108.0

# %% Advantage 2: functions are values, so they can be passed around
def apply_all(values, fn):
    return [fn(v) for v in values]

print(apply_all([100, 250], add_tax))
print(apply_all([100, 250], lambda p: p * 0.9))

# %% Advantage 3: small functions compose into a pipeline
from functools import reduce
orders = [("Laptop", 1200.0, 2), ("Mouse", 25.0, 10), ("Tablet", 600.0, 0)]
valid = filter(lambda o: o[2] > 0, orders)          # keep real orders
totals = map(lambda o: o[1] * o[2], valid)          # price x qty
grand = reduce(lambda a, b: a + b, totals, 0)       # sum
print(grand)

# %% Advantage 4: no shared state to corrupt, so testing is one line
assert add_tax(50) == 54.0
assert apply_all([1, 2], lambda x: x * 2) == [2, 4]
print("tests passed")
