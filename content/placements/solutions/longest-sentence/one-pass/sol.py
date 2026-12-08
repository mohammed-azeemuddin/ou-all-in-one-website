paragraph = input()
best = 0
words = 0          # words in the current sentence
in_word = False    # are we in the middle of a word?

for ch in paragraph:
    if ch in '.?!':
        best = max(best, words)   # the sentence ends here
        words = 0
        in_word = False
    elif ch.isspace():
        in_word = False
    elif not in_word:
        words += 1                # a new word starts
        in_word = True

best = max(best, words)           # a last sentence with no full stop
print(best)
