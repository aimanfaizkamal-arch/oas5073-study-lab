# %% Q1(a) Parse the raw string into a list of immutable records
from pprint import pprint

raw = "101-mohd-450.50,102-abdul-1200.00,103-lee-89.99,104-babu-665.67"

records = []                                   # mutable collection (list)
for segment in raw.split(","):                 # one segment per customer
    cust_id, name, amount = segment.strip().split("-")
    record = (cust_id.strip(), name.strip().upper(), float(amount))
    records.append(record)                     # each record is an immutable tuple

pprint(records)

# %% Q1(a) Prove the types the question asks for
print(type(records).__name__, "of", type(records[0]).__name__)
try:
    records[0][1] = "ALI"                      # tuples refuse changes
except TypeError as err:
    print("TypeError:", err)

# %% Q1(b) Iterate through the list to total the spend
total_spent = 0.0
for cust_id, name, amount in records:
    total_spent += amount
print(f"Total amount spent by all customers: {total_spent:.2f}")
