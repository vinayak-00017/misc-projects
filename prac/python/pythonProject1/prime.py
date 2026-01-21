
num = int(input('enter a number: '))


def isprime(x):
    count = 0
    for i in range(1,x):
        if x%i == 0:
            count += 1

    if count > 1 :
        print("not Prime")
    else:
        print("Prime")


isprime(num)