
num = int(input('enter number: '))


def reverse(x):
    ans = ""
    while(x>0):
        ans += str(x % 10)
        x //= 10
    return int(ans)

print(reverse(num))

