# A simple Python program for beginners
name = input("Enter your name: ")
age = int(input("Enter your age: "))

# Calculate the year the user will turn 100
current_year = 2026
years_to_100 = 100 - age
year_100 = current_year + years_to_100

print(f"Hi {name}! You will turn 100 years old in the year {year_100}.")