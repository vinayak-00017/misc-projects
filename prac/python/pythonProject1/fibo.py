num = int(input("enter a no : "))


def fibo(x):
    a = 0
    b = 1
    fib_list = []
    while a <= x:
        fib_list.append(a)
        a, b = b, a+b

    print(fib_list)


fibo(num)
