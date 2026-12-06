# %% Q1(a) Parse the sensor log into a list of tuples, skipping bad records
from pprint import pprint

raw_log = "S01|ipoh|31.5;S02|kuala lumpur|33.2;S03|seri iskandar|n/a;S04|penang|29.8;S05|kota bharu|30.4"

readings = []          # mutable collection of immutable records
rejected = []
for chunk in raw_log.split(";"):
    sensor, city, temp = chunk.split("|")
    try:
        readings.append((sensor, city.title(), float(temp)))
    except ValueError:                     # "n/a" cannot become a float
        rejected.append(sensor)

pprint(readings)
print("Rejected:", rejected)

# %% Q1(b) Summaries with a loop and a dictionary
hottest = readings[0]
for r in readings:
    if r[2] > hottest[2]:
        hottest = r
average = sum(t for _, _, t in readings) / len(readings)
by_city = {city: temp for _, city, temp in readings}

print(f"Hottest: {hottest[1]} at {hottest[2]} C")
print(f"Average of {len(readings)} valid readings: {average:.2f} C")
print("Above average:", [c for c, t in by_city.items() if t > average])
