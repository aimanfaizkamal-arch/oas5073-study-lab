# %% Q4 Data: monthly totals for two branches
import numpy as np
import matplotlib.pyplot as plt

np.random.seed(5073)
months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
sales = np.random.randint(50, 201, size=(6, 12))
ipoh, kl = sales[0], sales[1]
target = 120

# %% Q4(a)(b)(c) Two charts side by side on one canvas
fig, (left, right) = plt.subplots(1, 2, figsize=(13, 5))

left.plot(months, ipoh, marker="o", label="Ipoh")
left.plot(months, kl, marker="s", label="KL")
left.axhline(target, color="grey", linestyle="--", label="Target")
left.set_title("Monthly sales, Ipoh vs KL")
left.set_xlabel("Month")
left.set_ylabel("Sales (RM thousands)")
left.legend()
left.grid(alpha=0.3)

colours = ["seagreen" if v >= target else "indianred" for v in ipoh]
right.bar(months, ipoh, color=colours, edgecolor="black")
right.axhline(target, color="grey", linestyle="--")
right.set_title("Ipoh: months on or above target in green")
right.set_xlabel("Month")
right.set_ylabel("Sales (RM thousands)")
right.grid(axis="y", alpha=0.3)
right.set_axisbelow(True)

plt.tight_layout()
plt.savefig("ipoh_kl_sales.png", dpi=150)   # save before show
plt.show()
