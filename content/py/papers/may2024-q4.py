# %% Q4 The data exactly as in FIGURE Q4
sales_data = [
    (1, 'Laptop', 1200.00, 50, '2023-06-01'),
    (2, 'Smartphone', 800.00, 120, '2023-06-02'),
    (3, 'Headphones', 100.00, 300, '2023-06-03'),
    (4, 'Tablet', 600.00, 80, '2023-06-04'),
]

# %% Q4 One pass builds three totals
def analyse_sales(data):
    revenue = {}      # product -> total revenue
    quantity = {}     # product -> total units
    daily = {}        # date -> total units sold that day
    for product_id, name, price, qty, date in data:      # unpack each tuple
        revenue[name] = revenue.get(name, 0) + price * qty
        quantity[name] = quantity.get(name, 0) + qty
        daily[date] = daily.get(date, 0) + qty

    print("Total revenue by product")
    for name, total in revenue.items():
        print(f"  {name:<12} {total:>12,.2f}")

    best = max(quantity, key=quantity.get)
    print(f"\nBest-selling product: {best} ({quantity[best]} units)")

    top = max(daily.values())
    top_days = [d for d, units in daily.items() if units == top]
    print(f"Highest sales volume: {', '.join(top_days)} ({top} units)")

analyse_sales(sales_data)

# %% Q4 Check the aggregation with repeated products and dates
more = sales_data + [
    (1, 'Laptop', 1200.00, 30, '2023-06-02'),
    (3, 'Headphones', 100.00, 20, '2023-06-02'),
]
analyse_sales(more)
