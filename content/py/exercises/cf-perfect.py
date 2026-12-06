# %% Exercise 1: Boolean UDF, factors tested up to n // 2 (as in the notes)
def is_perfect(n):
    """True when the factors of n, excluding n, add up to n."""
    if n < 2:
        return False
    sum_factors = 0
    for i in range(1, n // 2 + 1):
        if n % i == 0:
            sum_factors += i
    return sum_factors == n

print(is_perfect(5), is_perfect(6), is_perfect(28))

# %% Exercise 2: call the UDF for every number in a range
def perfect_numbers(start, stop):
    return [n for n in range(start, stop + 1) if is_perfect(n)]

print(perfect_numbers(1, 10000))

# %% Faster: factors come in pairs (i, n // i), so stop at the square root
def is_perfect_fast(n):
    if n < 2:
        return False
    total, i = 1, 2
    while i * i <= n:
        if n % i == 0:
            total += i
            if i != n // i:
                total += n // i
        i += 1
    return total == n

print([n for n in range(1, 10001) if is_perfect_fast(n)])
