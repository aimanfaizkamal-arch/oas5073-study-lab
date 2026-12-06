# %% if / elif / else: the first true branch wins
def grade(score):
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    else:
        return "Below C"

for s in [95, 80, 72, 40]:
    print(s, grade(s))

# %% for loops and range(start, stop, step)
print(list(range(5)))            # 0..4, stop is never included
print(list(range(1, 10, 2)))     # 1 3 5 7 9
print(list(range(5, 0, -1)))     # count down
for i, subject in enumerate(["Physics", "Chemistry", "Biology"], start=1):
    print(i, subject)
for ch in "python":
    print(ch, end=" ")           # end=" " keeps the output on one line
print()

# %% while loops run until the condition turns False
balance, years = 1000.0, 0
while balance < 2000:
    balance *= 1.07              # forget to change balance and the loop never ends
    years += 1
print(f"Doubled after {years} years: {balance:.2f}")

# %% break, continue and pass
for n in range(1, 20):
    if n % 2 == 0:
        continue                 # skip even numbers
    if n > 9:
        break                    # leave the loop completely
    print(n, end=" ")
print()
for n in range(3):
    pass                         # placeholder: a block that does nothing yet

# %% Perfect numbers: the lecturer's case study (factors up to N // 2)
def is_perfect(n):
    sum_factors = 0
    for i in range(1, n // 2 + 1):
        if n % i == 0:
            sum_factors += i
    return n > 1 and sum_factors == n

print([n for n in range(1, 1000) if is_perfect(n)])
