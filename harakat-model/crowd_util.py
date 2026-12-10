from acc import MARKS
def skel(w):
    return ''.join({'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ى': 'ي', 'ة': 'ه'}.get(c, c) for c in w if c.isalpha() and c not in MARKS and c != 'ـ')
def skel_find(words, w):
    k = skel(w)
    for i, x in enumerate(words):
        if skel(x) == k: return i
    return max(range(len(words)), key=lambda i: sum(a == b for a, b in zip(skel(words[i]), k)) - abs(len(skel(words[i])) - len(k)))
