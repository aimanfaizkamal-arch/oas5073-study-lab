# %% Q3(a)(i) Create the DataFrame named sales
import pandas as pd

Sales_dict = {'Product1': [87, 96, 70], ' Product2': [100, 87, 90], ' Product3': [94, 77, 90],
              ' Product4': [100, 81, 82], ' Product5': [83, 65, 85]}

sales = pd.DataFrame(Sales_dict)
print(list(sales.columns))        # the figure's keys carry a leading space

# The leading spaces make sales['Product2'] fail. Strip them once:
sales.columns = sales.columns.str.strip()
print(list(sales.columns))

# %% Q3(a)(ii) Average sales for each product (one value per column)
sales.mean()

# %% Q3(a)(iii) 1. Display the current sales data
sales

# %% Q3(a)(iii) 2. Change the row labels to JAN, FEB, MAR
sales.index = ['JAN', 'FEB', 'MAR']
sales

# %% Q3(a)(iii) 3. Sales data for the first product
sales['Product1']                 # or sales.iloc[:, 0]

# %% Q3(a)(iii) 4. Sales data for January
sales.loc['JAN']

# %% Q3(a)(iii) 5. Sales data from January to March (label slices include the end)
sales.loc['JAN':'MAR']

# %% Q3(a)(iii) 6. The first two months (position slices exclude the end)
sales.iloc[:2]

# %% Q3(a)(iii) 7. First and third months, first three products only
sales.iloc[[0, 2], :3]

# %% Q3(a)(iii) 8. Highlight values of 90 or above
sales.style.map(lambda v: 'background-color: yellow' if v >= 90 else '')

# %% Q3(a)(iii) 9. Highlight values between 80 and 89
sales.style.map(lambda v: 'background-color: lightgreen' if 80 <= v <= 89 else '')

# %% Q3(a)(iii) 10. Set the third product's sales in the second month to 87
sales.iloc[1, 2] = 87             # same as sales.loc['FEB', 'Product3'] = 87
sales
