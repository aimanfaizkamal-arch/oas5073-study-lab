# %% Values, types and the operators exams use
price = 1200.0          # float
qty = 3                 # int
name = "laptop"         # str
in_stock = True         # bool
print(type(price).__name__, type(qty).__name__, type(name).__name__, type(in_stock).__name__)

print(17 / 5)    # true division  -> 3.4
print(17 // 5)   # floor division -> 3
print(17 % 5)    # remainder      -> 2  (n % i == 0 means i divides n)
print(2 ** 10)   # power          -> 1024

# %% Casting: input() always returns a string
text = "85"                      # pretend this came from input("Score: ")
print(text + "5", "vs", int(text) + 5)
print(float("450.50"), str(2024), int(3.99))

# %% f-strings: width, alignment and decimals
total = 234000
print(f"Total: {total:,.2f}")            # thousands separator, 2 decimals
print(f"|{'Laptop':<10}|{'RM':^6}|{42:>5}|")
print(f"{0.4567:.1%}")                   # percentage

# %% String methods for cleaning raw text
raw = "  101-mohd-450.50 "
clean = raw.strip()
parts = clean.split("-")
print(parts)
print("mohd".upper(), "mohd ali".capitalize(), "mohd ali".title())
print(", ".join(["a", "b", "c"]), "kl-ipoh".replace("-", " to "))
print(clean[:3], clean[-6:], clean[::-1][:3])   # slicing: start:stop:step
