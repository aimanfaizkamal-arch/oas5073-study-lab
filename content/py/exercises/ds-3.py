# %% Exercise 3: dictionaries are mutable (same object, new contents)
inventory = {"laptops": 15, "mice": 50, "monitors": 8}
before = id(inventory)

inventory["mice"] -= 5            # update a value
inventory["keyboards"] = 20       # add a pair
del inventory["monitors"]         # remove a pair
inventory.update({"laptops": 12}) # bulk update

print(inventory)
print("Same object after changes:", id(inventory) == before)
