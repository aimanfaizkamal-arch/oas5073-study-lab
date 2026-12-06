# %% Q4 ShopSmart transactions (list of tuples)
sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]

# %% Q4 Total sales revenue for each product
def revenue_by_product(data):
    totals = {}
    for _, name, price, qty, _ in data:
        totals[name] = totals.get(name, 0.0) + price * qty
    return totals

for name, total in revenue_by_product(sales_data).items():
    print(f"{name:<11} {total:>11,.2f}")
print(f"{'All':<11} {sum(revenue_by_product(sales_data).values()):>11,.2f}")

# %% Q4 Best-selling product (highest TOTAL quantity, so add up repeats first)
def best_seller(data):
    qty_by_product = {}
    for _, name, _, qty, _ in data:
        qty_by_product[name] = qty_by_product.get(name, 0) + qty
    name = max(qty_by_product, key=qty_by_product.get)
    return name, qty_by_product[name]

name, units = best_seller(sales_data)
print(f"Best-selling product: {name} ({units} units)")

# %% Q4 Day(s) with the highest sales volume (keep ties)
def peak_days(data):
    volume = {}
    for _, _, _, qty, date in data:
        volume[date] = volume.get(date, 0) + qty
    peak = max(volume.values())
    return [d for d, v in volume.items() if v == peak], peak

days, peak = peak_days(sales_data)
print(f"Highest sales volume: {days} with {peak} units")
