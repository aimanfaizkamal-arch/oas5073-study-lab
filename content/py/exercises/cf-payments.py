# %% Self-review: create the data file (the notepad step)
lines = """customer,email,amount,payment
Aina,aina@example.com,250.00,paid
Ben,ben@example.com,120.50,pending
Chong,chong@example.com,980.00,paid
Devi,devi@example.com,45.90,pending
"""
with open("customers.csv", "w") as f:
    f.write(lines)

# %% Open the file, iterate through every record, decide, act
def send_email(to, subject, body):
    print(f"To: {to}\nSubject: {subject}\n{body}\n")   # stands in for a real mail call

with open("customers.csv") as f:
    header = f.readline()                              # skip the header row
    for line in f:
        name, email, amount, status = line.strip().split(",")
        if status == "pending":
            send_email(email, "Payment reminder",
                       f"Dear {name}, RM {float(amount):.2f} is still due.")
        else:
            send_email(email, "Invoice",
                       f"Dear {name}, thank you. Invoice for RM {float(amount):.2f} attached.")
