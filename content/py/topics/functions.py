# %% def, parameters, return and default values
def repeat_item(item, count=2):
    """Generalise [2] * 5: return a list of item repeated count times."""
    return [item] * count

print(repeat_item(2, 5))
print(repeat_item("x"))          # uses the default count

# %% *args collects any number of positional arguments as a tuple
def sum_all(*args):
    return sum(args)

print(sum_all(10, 20, 30, 40))

# %% **kwargs collects keyword arguments as a dictionary
def profile(**info):
    return ", ".join(f"{k}={v}" for k, v in info.items())

print(profile(name="Alex", role="Developer"))

# %% Boolean functions return True or False and read like questions
def is_leap_year(year):
    return (year % 4 == 0 and year % 100 != 0) or year % 400 == 0

print(is_leap_year(2024), is_leap_year(1900), is_leap_year(2000))

# %% lambda, map, filter and sorted(key=...)
nums = [3, 8, 1, 9, 4]
print(list(map(lambda x: x * x, nums)))
print(list(filter(lambda x: x % 2 == 0, nums)))
stock = {"mice": 50, "laptops": 15, "monitors": 8}
print(sorted(stock, key=stock.get))           # keys ordered by their values

# %% Scope: names made inside a function stay inside
counter = 0
def bump():
    counter = 99                 # a new local name, the global is untouched
    return counter
print(bump(), counter)
