# %% Exercise 2: what happens to a repeated key?
employee_profile = {
    "name": "Alex",
    "role": "Developer",
    "salary": 5000,
    "role": "Manager"
}
print(employee_profile)
print(len(employee_profile), "keys, not 4")
