# %% Exercise 3: Boolean UDF for leap years
def is_leap_year(year):
    """Divisible by 4, except centuries, unless divisible by 400."""
    if year % 400 == 0:
        return True
    if year % 100 == 0:
        return False
    return year % 4 == 0

for y in [1900, 2000, 2024, 2025]:
    print(y, is_leap_year(y))

# %% Exercise 4: leap years in a range
def leap_years(start, end):
    return [y for y in range(start, end + 1) if is_leap_year(y)]

result = leap_years(1990, 2025)
print(result)
print(len(result), "leap years")
