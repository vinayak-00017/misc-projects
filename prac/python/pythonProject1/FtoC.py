temp = float(input("enter temperature in F:"))


def convert(f):
    return (f - 32)*5 / 9.0


print(convert(temp))
