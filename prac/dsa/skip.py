def skip(st):
    if len(st) == 0:
        return ""

    ch = st[0]

    if st.startswith("app") and not st.startswith("apple"):
        return skip(st[3:])
    else:
        return ch + skip(st[1:])


print(skip("whaaaaaappletappt"))
