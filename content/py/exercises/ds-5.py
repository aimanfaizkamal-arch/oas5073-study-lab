# %% Exercise 5: generalise [2] * 5 with a UDF
def repeat_element(element, count):
    """Return a new list holding element repeated count times."""
    if count < 0:
        raise ValueError("count must be 0 or more")
    return [element] * count

print(repeat_element(2, 5))
print(repeat_element("na", 3))
print(repeat_element(None, 0))

# %% Same result with a loop, to show what * does
def repeat_with_loop(element, count):
    result = []
    for _ in range(count):
        result.append(element)
    return result

print(repeat_with_loop(2, 5) == repeat_element(2, 5))
