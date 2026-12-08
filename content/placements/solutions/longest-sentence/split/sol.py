import re

paragraph = input()
# Cut at every . ? or ! to get the sentences, then count the words in each.
sentences = re.split(r'[.?!]', paragraph)
best = 0
for sentence in sentences:
    best = max(best, len(sentence.split()))
print(best)
