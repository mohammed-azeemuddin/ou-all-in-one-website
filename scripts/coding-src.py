"""
Source of truth for the coding practice problems. Run:  python3 scripts/coding-src.py
It runs every sample input through the problem's Python reference solution and writes
content/placements/coding.mjs with the real outputs, so a sample can never show a wrong answer.

"asked" tags are candidate-reported (memory-based) from public prep sites and interview posts;
companies do not publish their questions. Statements are written in our own words.
Fields: id, title, topic, level, statement, input, output, constraints, samples (inputs only),
hint, asked [(company, when, source)], solution (Python, reads stdin, prints the answer).
"""
import io, json, os, sys, contextlib

S = {
    'tcs_pi': 'https://prepinsta.com/tcs-coding-questions/',
    'tcs_un': 'https://unstop.com/blog/tcs-nqt-coding-questions',
    'inf_cm': 'https://campusmonk.in/top-50-infosys-coding-questions-2021-2026-se-dse-sp-roles-pyq-easy-medium-hard/',
    'inf_gl': 'https://www.mygreatlearning.com/blog/infosys-sp-dse-coding-questions-with-answers-2026/',
    'wip_fp': 'https://faceprep.in/article/wipro-coding-questions-for-wipro-nlth-2025-wipro-programming-questions-automata/',
    'wip_pp': 'https://placementpapers.app/wipro/coding-questions/',
    'acc_pi': 'https://prepinsta.com/accenture/coding/',
    'acc_pp': 'https://placementpapers.app/accenture/coding-questions/',
    'acc_if': 'https://interviewfox.ai/interview-questions/accenture-hackerrank/',
    'cog_lc': 'https://www.lets-code.co.in/previousyearcodingquestion/cognizantcodingquestions/',
    'cog_un': 'https://unstop.com/blog/cognizant-genc-next-coding-questions',
    'cap_sc': 'https://www.scribd.com/document/920184080/Capgemini-Coding-Assessment-tech6sense',
    'cap_im': 'https://impactmillions.org/capgemini-coding-questions/',
    'hcl_fc': 'https://www.fundocareer.com/blog/interview-guides/hcl-interview-questions-2026',
    'hcl_hy': 'https://hynts.in/preparation/company-wise-dsa-sheet/hcl-dsa-interview-questions/',
    'del_lc': 'https://www.lets-code.co.in/previousyearcodingquestion/deloitte-nla-previous-year-coding-questions/',
    'del_gv': 'https://www.guvi.in/blog/deloitte-nla-experience/',
    'tm_im': 'https://impactmillions.org/tech-mahindra-previous-year-coding-questions/',
    'tm_kg': 'https://www.knowledgegate.ai/blog/tech-mahindra-coding-questions-patterns-and-solved-examples',
    'lti_lc': 'https://leetcode.com/discuss/post/8495039/ltimindtree-interview-experience-2025-ba-bles/',
    'lti_fp': 'https://faceprep.in/article/mindtree-placement-papers-with-solutions-for-mindtree-online-test/',
    'lti_ci': 'https://www.crackinterviewai.in/blog/ltimindtree-interview-questions-freshers',
    'tcs_gh': 'https://github.com/Arjunpolen/TCS-NQT-PYQ-QUESTIONS',
    'inf_sp_29': 'Candidate posts (r/infosys) after the SP/DSE in-person coding round, 29 Nov 2026 (shared by the site owner)',
    'inf_sp_22': 'Candidate posts after the SP/DSE coding rounds of 22 Nov 2026, incl. KLU Bachupally morning shift (shared by the site owner)',
    'inf_sp_old': 'Infosys SP & DSE Java coding practice set (shared by the site owner)',
    'inf_sp_6dec': 'Candidate reports collected after the SP/DSE coding round of 6 Dec 2026 (shared by the site owner)',
}

P = []
def add(**k):
    P.append(k)

# ---------------- Arrays ----------------
add(id='second-largest', title='Second largest number', topic='Arrays', level='Easy',
    statement='Read N integers and print the second largest distinct value. If it does not exist, print -1.',
    input='First line: N. Second line: N integers.', output='The second largest distinct value, or -1.',
    constraints='1 ≤ N ≤ 10^5; values fit in a 32-bit integer.',
    samples=['5\n4 9 2 9 7', '3\n5 5 5'],
    hint='Track the largest and second largest in one pass, skipping values equal to the largest.',
    asked=[('infosys', '2022–25', S['inf_cm']), ('accenture', None, S['acc_pp']), ('cognizant-genc', None, S['cog_lc']), ('ltimindtree', None, S['lti_ci'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
s=sorted(set(a)); print(s[-2] if len(s)>1 else -1)''')

add(id='array-rotation', title='Rotate an array', topic='Arrays', level='Easy',
    statement='Read an array and an integer K. Rotate the array to the right by K positions and print it.',
    input='First line: N. Second line: N integers. Third line: K.', output='The rotated array, space-separated.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ K ≤ 10^9.',
    samples=['5\n1 2 3 4 5\n2', '3\n7 8 9\n4'],
    hint='Use K mod N; the element at index i moves to (i + K) mod N.',
    asked=[('infosys', '2021–25', S['inf_cm']), ('accenture', None, S['acc_pp'])],
    solution='''n=int(input()); a=input().split(); k=int(input())%n
print(*(a[-k:]+a[:-k] if k else a))''')

add(id='missing-number', title='Find the missing number', topic='Arrays', level='Easy',
    statement='The numbers 1 to N were written down, one was lost and the rest were shuffled. Given the N − 1 numbers that remain, print the missing one.',
    input='First line: N. Second line: N − 1 distinct integers from 1 to N.', output='The missing number.',
    constraints='2 ≤ N ≤ 10^6.',
    samples=['5\n1 2 4 5', '2\n2'],
    hint='The sum 1 + 2 + … + N is N(N+1)/2; subtract the sum of what you have.',
    asked=[('infosys', '2021–26', S['inf_cm']), ('wipro-elite-nth', None, S['wip_fp']), ('accenture', None, S['acc_pp']), ('cognizant-genc', None, S['cog_lc']), ('deloitte', '2025', S['del_gv'])],
    solution='''n=int(input()); a=list(map(int,input().split())) if n>1 else []
print(n*(n+1)//2-sum(a))''')

add(id='move-zeros', title='Move zeros to the end', topic='Arrays', level='Easy',
    statement='Move every 0 in the array to the end, keeping the other numbers in their original order.',
    input='First line: N. Second line: N integers.', output='The new array, space-separated.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\n0 1 0 3 12 0', '3\n0 0 5'],
    hint='Copy non-zero values forward with a write pointer, then fill the rest with zeros.',
    asked=[('tcs-nqt', '2026', S['tcs_gh']), ('hcltech', None, S['hcl_hy']), ('deloitte', None, S['del_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
b=[x for x in a if x]; print(*(b+[0]*(n-len(b))))''')

add(id='even-first', title='Even numbers first', topic='Arrays', level='Easy',
    statement='Rearrange the array so all even numbers come before all odd numbers. Keep the original order inside each group.',
    input='First line: N. Second line: N integers.', output='The rearranged array, space-separated.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['7\n3 8 5 2 9 4 1', '4\n1 3 5 7'],
    hint='Two passes: print the evens in order, then the odds in order.',
    asked=[('wipro-elite-nth', None, S['wip_fp'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
print(*([x for x in a if x%2==0]+[x for x in a if x%2]))''')

add(id='record-breakers', title='Count the record-breakers', topic='Arrays', level='Easy',
    statement='A value is a record if it is bigger than every value before it (the first value always counts). Count the records in the array.',
    input='First line: N. Second line: N integers.', output='The number of records.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\n3 4 1 6 2 7', '4\n5 5 4 3'],
    hint='Keep the running maximum and count each time a value beats it.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
best=None; c=0
for x in a:
    if best is None or x>best: c+=1; best=x
print(c)''')

add(id='cruise-peak', title='Peak guests on board', topic='Arrays', level='Easy',
    statement='A cruise ship starts empty. Every hour some guests board and then some leave. Given the boarding and leaving counts for each hour, print the largest number of guests on board at the end of any hour.',
    input='First line: H (hours). Second line: H boarding counts. Third line: H leaving counts.', output='The maximum number of guests on board.',
    constraints='1 ≤ H ≤ 10^5; counts never make the total negative.',
    samples=['5\n7 0 5 1 3\n1 2 1 3 4', '3\n2 3 0\n0 1 4'],
    hint='Keep a running total: add the boarders, subtract the leavers, track the maximum.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''h=int(input()); e=list(map(int,input().split())); x=list(map(int,input().split()))
cur=best=0
for i in range(h):
    cur+=e[i]-x[i]; best=max(best,cur)
print(best)''')

add(id='first-odd-count', title='First colour with an odd count', topic='Arrays', level='Easy',
    statement='Balloons of different colours are listed in order. Print the first colour (by first appearance) that appears an odd number of times. If every colour appears an even number of times, print "All are even".',
    input='First line: N. Second line: N colour names.', output='A colour name, or All are even.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\nred blue red green blue blue', '4\nred red blue blue'],
    hint='Count with a dictionary, then walk the list again in order of first appearance.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''n=int(input()); a=input().split()
from collections import Counter
c=Counter(a); seen=set()
for x in a:
    if x in seen: continue
    seen.add(x)
    if c[x]%2: print(x); break
else: print('All are even')''')

add(id='row-most-ones', title='Row with the most 1s', topic='Arrays', level='Easy',
    statement='Given a grid of 0s and 1s, print the row number (starting from 1) that has the most 1s. If rows tie, print the smallest row number. If the grid has no 1s at all, print -1.',
    input='First line: R and C. Next R lines: C values (0 or 1).', output='A row number, or -1.',
    constraints='1 ≤ R, C ≤ 1000.',
    samples=['3 4\n0 1 1 0\n1 1 1 0\n0 0 0 1', '2 2\n0 0\n0 0'],
    hint='Sum each row and remember the first row with the biggest sum.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''r,c=map(int,input().split()); best=0; ans=-1
for i in range(r):
    s=sum(map(int,input().split()))
    if s>best: best=s; ans=i+1
print(ans)''')

add(id='max-subarray-sum', title='Maximum subarray sum', topic='Arrays', level='Medium',
    statement='Find the contiguous part of the array (at least one element) with the largest sum, and print that sum.',
    input='First line: N. Second line: N integers.', output='The largest subarray sum.',
    constraints='1 ≤ N ≤ 10^5; −10^4 ≤ value ≤ 10^4.',
    samples=['9\n-2 1 -3 4 -1 2 1 -5 4', '3\n-3 -1 -2'],
    hint="Kadane's idea: the best sum ending here is either this value alone or this value plus the best sum ending at the previous index.",
    asked=[('infosys', 'SP / DSE', S['inf_gl']), ('cognizant-genc', None, S['cog_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
cur=best=a[0]
for x in a[1:]:
    cur=max(x,cur+x); best=max(best,cur)
print(best)''')

add(id='right-greatest', title='Greatest element on the right', topic='Arrays', level='Easy',
    statement='Replace every element with the greatest element to its right, and the last element with -1. Print the new array.',
    input='First line: N. Second line: N integers.', output='The new array, space-separated.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\n16 17 4 3 5 2', '1\n9'],
    hint='Walk from the right end, carrying the maximum seen so far.',
    asked=[('cognizant-genc', 'GenC Next', S['cog_un'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
out=[0]*n; m=-1
for i in range(n-1,-1,-1):
    out[i]=m; m=max(m,a[i])
print(*out)''')

add(id='middle-sum-triplets', title='Middle equals the sum of its neighbours', topic='Arrays', level='Easy',
    statement='Count the groups of three consecutive elements where the first plus the third equals the middle one.',
    input='First line: N. Second line: N integers.', output='The number of such groups.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['5\n1 3 2 -1 -3', '4\n1 1 1 1'],
    hint='Check a[i] + a[i+2] == a[i+1] for every i from 0 to N−3.',
    asked=[('cognizant-genc', None, S['cog_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
print(sum(1 for i in range(n-2) if a[i]+a[i+2]==a[i+1]))''')

add(id='merge-sorted', title='Merge two sorted arrays', topic='Sorting and searching', level='Easy',
    statement='Merge two arrays that are already sorted in ascending order into one sorted array, without using a sort function.',
    input='Line 1: N. Line 2: N sorted integers. Line 3: M. Line 4: M sorted integers.', output='The merged array, space-separated.',
    constraints='1 ≤ N, M ≤ 10^5.',
    samples=['3\n1 4 7\n4\n2 3 8 9', '2\n5 5\n1\n5'],
    hint='Two pointers: always take the smaller front element.',
    asked=[('ltimindtree', '2025', S['lti_lc']), ('cognizant-genc', None, S['cog_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split())); m=int(input()); b=list(map(int,input().split()))
i=j=0; out=[]
while i<n and j<m:
    if a[i]<=b[j]: out.append(a[i]); i+=1
    else: out.append(b[j]); j+=1
print(*(out+a[i:]+b[j:]))''')

add(id='subarray-sum-k', title='Subarrays with sum K', topic='Arrays', level='Medium',
    statement='Count the contiguous subarrays whose elements add up to exactly K.',
    input='First line: N. Second line: N integers (may be negative). Third line: K.', output='The number of subarrays.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['5\n1 2 3 -2 2\n3', '3\n1 1 1\n2'],
    hint='Use prefix sums and a dictionary counting how often each prefix sum has appeared.',
    asked=[('tcs-nqt', '26 Apr and 6 May 2024', S['tcs_gh']), ('hcltech', None, S['hcl_hy'])],
    solution='''n=int(input()); a=list(map(int,input().split())); k=int(input())
from collections import defaultdict
seen=defaultdict(int); seen[0]=1; s=c=0
for x in a:
    s+=x; c+=seen[s-k]; seen[s]+=1
print(c)''')

add(id='odd-sum-subarrays', title='Subarrays with an odd sum', topic='Arrays', level='Medium',
    statement='Count the contiguous subarrays whose sum is odd.',
    input='First line: N. Second line: N integers.', output='The number of subarrays with an odd sum.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['3\n1 3 5', '4\n2 4 6 8'],
    hint='A subarray sum is odd when the two prefix sums around it have different parity. Count odd and even prefixes.',
    asked=[('deloitte', None, S['del_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
odd=0; even=1; s=c=0
for x in a:
    s+=x
    if s%2: c+=even; odd+=1
    else: c+=odd; even+=1
print(c)''')

add(id='count-within-diff', title='Count values close to a number', topic='Arrays', level='Easy',
    statement='Count the elements whose distance from a given number is at most D, that is |a[i] − num| ≤ D. If none qualify, print -1.',
    input='Line 1: N. Line 2: N integers. Line 3: num. Line 4: D.', output='The count, or -1.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ D.',
    samples=['5\n12 3 14 56 77\n13\n2', '3\n1 2 3\n10\n1'],
    hint='Loop once and compare abs(a[i] − num) with D.',
    asked=[('accenture', 'Aug 2022', S['acc_pi']), ('deloitte', None, S['del_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split())); num=int(input()); d=int(input())
c=sum(1 for x in a if abs(x-num)<=d); print(c if c else -1)''')

add(id='longest-decreasing-run', title='Longest decreasing run', topic='Arrays', level='Easy',
    statement='Find the length of the longest stretch of consecutive elements where each element is strictly smaller than the one before it.',
    input='First line: N. Second line: N integers.', output='The length of the longest decreasing run.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['8\n9 7 4 6 5 3 1 2', '3\n1 2 3'],
    hint='Extend the current run while a[i] < a[i−1], otherwise restart it at 1.',
    asked=[('capgemini', '2026 batch', S['cap_sc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
best=cur=1
for i in range(1,n):
    cur=cur+1 if a[i]<a[i-1] else 1; best=max(best,cur)
print(best)''')

add(id='pair-min-sum', title='Best sum of pair minimums', topic='Sorting and searching', level='Easy',
    statement='Split 2N numbers into N pairs so that the sum of the smaller number in each pair is as large as possible. Print that sum.',
    input='First line: 2N (an even number). Second line: the 2N integers.', output='The largest possible sum of pair minimums.',
    constraints='2 ≤ 2N ≤ 10^5.',
    samples=['4\n1 4 3 2', '6\n6 2 6 5 1 2'],
    hint='Sort, then pair neighbours: add every second element starting from the first.',
    asked=[('capgemini', '2026 batch', S['cap_sc'])],
    solution='''n=int(input()); a=sorted(map(int,input().split()))
print(sum(a[0::2]))''')

add(id='diagonal-sum', title='Sum of both diagonals', topic='Arrays', level='Easy',
    statement='Given a square matrix, print the sum of its main diagonal and its other diagonal. If N is odd, count the centre element only once.',
    input='First line: N. Next N lines: N integers each.', output='The diagonal sum.',
    constraints='1 ≤ N ≤ 1000.',
    samples=['3\n1 2 3\n4 5 6\n7 8 9', '2\n1 2\n3 4'],
    hint='Add m[i][i] and m[i][N−1−i]; subtract the centre once when N is odd.',
    asked=[('infosys', '2022–24', S['inf_cm']), ('wipro-elite-nth', None, S['wip_pp'])],
    solution='''n=int(input()); m=[list(map(int,input().split())) for _ in range(n)]
s=sum(m[i][i]+m[i][n-1-i] for i in range(n))
if n%2: s-=m[n//2][n//2]
print(s)''')

add(id='rat-count-house', title='Houses needed to feed the rats', topic='Arrays', level='Easy',
    statement='There are R rats and each needs U units of food. Houses are visited in order and each holds some food. Print the smallest number of houses (from the first) whose food together is enough for all the rats. If all houses together are not enough, print 0.',
    input='Line 1: R. Line 2: U. Line 3: N. Line 4: food in each of the N houses.', output='The number of houses, or 0.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['7\n2\n8\n2 8 3 5 7 4 1 2', '5\n3\n3\n1 2 3'],
    hint='Need = R × U. Add house food one by one until the total reaches the need.',
    asked=[('accenture', 'Aug 2022', S['acc_pi'])],
    solution='''r=int(input()); u=int(input()); n=int(input()); a=list(map(int,input().split()))
need=r*u; s=0; ans=0
for i,x in enumerate(a):
    s+=x
    if s>=need: ans=i+1; break
print(ans)''')

add(id='odd-even-count-diff', title='Odd count minus even count', topic='Arrays', level='Easy',
    statement='Print the number of odd elements minus the number of even elements.',
    input='First line: N. Second line: N integers.', output='One integer (may be negative).',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['7\n5 9 4 8 2 3 6', '3\n1 3 5'],
    hint='One loop with two counters.',
    asked=[('tech-mahindra', '2024', S['tm_im'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
o=sum(1 for x in a if x%2); print(o-(n-o))''')

add(id='red-green-pen', title='Pen switches', topic='Arrays', level='Easy',
    statement='A teacher writes a list of numbers: odd numbers in green, even numbers in red. Count how many times she has to switch from the green pen to the red pen while writing the list in order.',
    input='First line: N. Second line: N integers.', output='The number of green-to-red switches.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\n1 2 3 5 4 6', '3\n2 4 1'],
    hint='Count positions where an odd number is immediately followed by an even number.',
    asked=[('cognizant-genc', None, S['cog_lc'])],
    solution='''n=int(input()); a=list(map(int,input().split()))
print(sum(1 for i in range(1,n) if a[i-1]%2 and a[i]%2==0))''')

add(id='longest-increasing-subsequence', title='Longest increasing subsequence', topic='Dynamic programming', level='Medium',
    statement='Print the length of the longest strictly increasing subsequence (elements need not be next to each other, but must keep their order).',
    input='First line: N. Second line: N integers.', output='The length of the longest increasing subsequence.',
    constraints='1 ≤ N ≤ 10^4.',
    samples=['8\n10 9 2 5 3 7 101 18', '4\n7 7 7 7'],
    hint='dp[i] = 1 + the best dp[j] for j < i with a[j] < a[i]. (A binary-search version runs in N log N.)',
    asked=[('infosys', 'DSE / SP, 2021–26', S['inf_cm'])],
    solution='''import bisect
n=int(input()); a=list(map(int,input().split())); t=[]
for x in a:
    i=bisect.bisect_left(t,x)
    if i==len(t): t.append(x)
    else: t[i]=x
print(len(t))''')

add(id='coin-change', title='Fewest coins', topic='Dynamic programming', level='Hard',
    statement='Given coin values (unlimited coins of each) and an amount, print the smallest number of coins that make the amount exactly. If it cannot be made, print -1.',
    input='Line 1: N (number of coin values). Line 2: the N coin values. Line 3: the amount.', output='The fewest coins, or -1.',
    constraints='1 ≤ N ≤ 100; 0 ≤ amount ≤ 10^4.',
    samples=['3\n1 2 5\n11', '1\n2\n3'],
    hint='dp[x] = 1 + min(dp[x − coin]) over all coins, with dp[0] = 0.',
    asked=[('infosys', 'DSE / SP, 2021–26', S['inf_cm'])],
    solution='''n=int(input()); c=list(map(int,input().split())); amt=int(input())
INF=10**9; dp=[0]+[INF]*amt
for x in range(1,amt+1):
    for v in c:
        if v<=x and dp[x-v]+1<dp[x]: dp[x]=dp[x-v]+1
print(dp[amt] if dp[amt]<INF else -1)''')

# ---------------- Strings ----------------
add(id='palindrome', title='Palindrome check', topic='Strings', level='Easy',
    statement='Read a string and print YES if it reads the same forwards and backwards (ignoring case), otherwise NO.',
    input='One line: the string.', output='YES or NO.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['Level', 'Placement'],
    hint='Compare characters from both ends moving inwards.',
    asked=[('infosys', '2021–26', S['inf_cm']), ('accenture', None, S['acc_pp']), ('cognizant-genc', None, S['cog_lc']), ('deloitte', 'Feb 2026', S['del_gv']), ('ltimindtree', None, S['lti_ci'])],
    solution='''s=input().strip().lower(); print('YES' if s==s[::-1] else 'NO')''')

add(id='vowel-count', title='Count vowels', topic='Strings', level='Easy',
    statement='Read a line of text and print how many vowels (a, e, i, o, u, either case) it contains.',
    input='One line of text.', output='The number of vowels.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['Osmania University', 'Rhythm'],
    hint='Lower-case the text and check each character against "aeiou".',
    asked=[('infosys', '2021–23', S['inf_cm']), ('accenture', None, S['acc_pp']), ('cognizant-genc', None, S['cog_lc'])],
    solution='''s=input(); print(sum(ch in 'aeiouAEIOU' for ch in s))''')

add(id='frequency', title='Character frequency', topic='Strings', level='Easy',
    statement='Read a lowercase word and print each distinct character with its count, in order of first appearance.',
    input='One lowercase word.', output='Pairs like b1 a3 n2, space-separated.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['banana', 'level'],
    hint='Use a dictionary or an array of 26 counts, and remember first-appearance order.',
    asked=[],
    solution='''s=input().strip(); from collections import Counter
c=Counter(s); seen=[]
for ch in s:
    if ch not in seen: seen.append(ch)
print(' '.join(f'{ch}{c[ch]}' for ch in seen))''')

add(id='reverse-words', title='Reverse the words', topic='Strings', level='Easy',
    statement='Reverse the order of the words in a sentence. The letters inside each word stay as they are. Separate the words with single spaces.',
    input='One line: the sentence.', output='The words in reverse order.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['placements are coming soon', 'hello'],
    hint='Split on spaces, reverse the list, join with one space.',
    asked=[('wipro-elite-nth', None, S['wip_fp']), ('accenture', None, S['acc_pp']), ('hcltech', None, S['hcl_hy'])],
    solution='''print(' '.join(input().split()[::-1]))''')

add(id='first-unique-char', title='First non-repeating character', topic='Strings', level='Easy',
    statement='Print the first character of the string that appears exactly once. If there is none, print -1.',
    input='One line: the string.', output='A character, or -1.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['swiss', 'aabb'],
    hint='Count every character first, then scan again from the left.',
    asked=[('tcs-nqt', '6 May 2024', S['tcs_gh']), ('wipro-elite-nth', None, S['wip_fp']), ('infosys', '2021–25', S['inf_cm']), ('accenture', None, S['acc_pp'])],
    solution='''s=input().strip(); from collections import Counter
c=Counter(s); print(next((ch for ch in s if c[ch]==1),-1))''')

add(id='anagram', title='Anagram check', topic='Strings', level='Easy',
    statement='Two words are anagrams if they use exactly the same letters the same number of times. Ignoring case and spaces, print YES if the two lines are anagrams, otherwise NO.',
    input='Two lines, one string each.', output='YES or NO.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['Listen\nSilent', 'apple\npapel s'],
    hint='Compare sorted letters, or letter counts.',
    asked=[('infosys', '2021–25', S['inf_cm']), ('accenture', None, S['acc_pp'])],
    solution='''a=input().lower().replace(' ',''); b=input().lower().replace(' ','')
print('YES' if sorted(a)==sorted(b) else 'NO')''')

add(id='valid-brackets', title='Balanced brackets', topic='Strings', level='Medium',
    statement='A string contains only the brackets ( ) [ ] { }. Print YES if every bracket is closed by the right type in the right order, otherwise NO.',
    input='One line: the bracket string.', output='YES or NO.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['{[()]}()', '([)]'],
    hint='Push opening brackets on a stack; each closing bracket must match the top.',
    asked=[('infosys', '2021–26', S['inf_cm']), ('hcltech', None, S['hcl_hy'])],
    solution='''s=input().strip(); st=[]; pair={')':'(',']':'[','}':'{'}; ok=True
for ch in s:
    if ch in '([{': st.append(ch)
    elif not st or st.pop()!=pair[ch]: ok=False; break
print('YES' if ok and not st else 'NO')''')

add(id='longest-unique-substring', title='Longest substring without repeats', topic='Strings', level='Medium',
    statement='Print the length of the longest substring in which no character repeats.',
    input='One line: the string.', output='The length.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['abcabcbb', 'bbbbb'],
    hint='Sliding window: remember the last index of each character and move the left edge past repeats.',
    asked=[('infosys', 'DSE / SP, 2021–26', S['inf_cm']), ('tech-mahindra', None, S['tm_kg']), ('ltimindtree', None, S['lti_ci'])],
    solution='''s=input().strip(); last={}; left=best=0
for i,ch in enumerate(s):
    if ch in last and last[ch]>=left: left=last[ch]+1
    last[ch]=i; best=max(best,i-left+1)
print(best)''')

add(id='backspace-compare', title='Typing with backspace', topic='Strings', level='Easy',
    statement='Two people type on a keyboard where # is the backspace key (it deletes the previous character, if any). Given what each typed, print YES if they end up with the same text, otherwise NO.',
    input='Two lines, one typed string each.', output='YES or NO.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['ab#c\nad#c', 'a#c\nb'],
    hint='Build each final text with a stack: push letters, pop on #.',
    asked=[('tcs-nqt', None, S['tcs_un'])],
    solution='''def f(s):
    st=[]
    for ch in s:
        if ch=='#':
            if st: st.pop()
        else: st.append(ch)
    return ''.join(st)
print('YES' if f(input().strip())==f(input().strip()) else 'NO')''')

add(id='pangram', title='Pangram check', topic='Strings', level='Easy',
    statement='A pangram uses every letter of the English alphabet at least once. Ignoring case and non-letters, print YES if the line is a pangram, otherwise NO.',
    input='One line of text.', output='YES or NO.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['The quick brown fox jumps over the lazy dog', 'Hello world'],
    hint='Collect the lower-case letters in a set and check its size is 26.',
    asked=[('tcs-nqt', None, S['tcs_un'])],
    solution='''s=input().lower(); print('YES' if len({c for c in s if 'a'<=c<='z'})==26 else 'NO')''')

add(id='longest-sentence', title='Longest sentence', topic='Strings', level='Easy',
    statement='A paragraph is made of sentences that end with a full stop, question mark or exclamation mark. Print the number of words in the longest sentence.',
    input='One line: the paragraph.', output='The word count of the longest sentence.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['We met. It was a long and happy day! Bye.', 'One sentence only'],
    hint='Split on . ? ! and count the words in each piece.',
    asked=[('tcs-nqt', None, S['tcs_un'])],
    solution='''import re
parts=re.split(r'[.?!]', input()); print(max(len(p.split()) for p in parts))''')

add(id='caesar-shift', title='Shift cipher for letters and digits', topic='Strings', level='Easy',
    statement='Encrypt a message by shifting each letter K places forward in the alphabet (wrapping z to a, keeping its case) and each digit K places forward (wrapping 9 to 0). Other characters stay the same.',
    input='First line: K. Second line: the message.', output='The encrypted message.',
    constraints='0 ≤ K ≤ 10^9; 1 ≤ length ≤ 10^5.',
    samples=['3\nOU2026 rocks!', '27\nzZ9'],
    hint='Use (position + K) mod 26 for letters and mod 10 for digits.',
    asked=[('tcs-nqt', None, S['tcs_pi'])],
    solution='''k=int(input()); s=input(); out=[]
for ch in s:
    if 'a'<=ch<='z': out.append(chr((ord(ch)-97+k)%26+97))
    elif 'A'<=ch<='Z': out.append(chr((ord(ch)-65+k)%26+65))
    elif ch.isdigit(): out.append(str((int(ch)+k)%10))
    else: out.append(ch)
print(''.join(out))''')

add(id='star-hash-balance', title='Stars versus hashes', topic='Strings', level='Easy',
    statement='A string contains only * and # characters. Print the number of * minus the number of #.',
    input='One line: the string.', output='One integer (may be negative).',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['###***#**', '##'],
    hint='Count each character once.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''s=input().strip(); print(s.count('*')-s.count('#'))''')

add(id='password-checker', title='Password checker', topic='Strings', level='Easy',
    statement='A password is valid when it has at least 8 characters, at least one capital letter, at least one digit, no spaces or slashes, and does not start with a digit. Print Valid or Invalid.',
    input='One line: the password.', output='Valid or Invalid.',
    constraints='1 ≤ length ≤ 100.',
    samples=['Ouall1nOne', '1Password'],
    hint='Check each rule separately with simple loops or any().',
    asked=[('accenture', 'Aug 2022; 2025–26', S['acc_pi']), ('accenture', None, S['acc_if'])],
    solution='''s=input().rstrip('\\n')
ok=len(s)>=8 and any(c.isupper() for c in s) and any(c.isdigit() for c in s) and ' ' not in s and '/' not in s and not s[0].isdigit()
print('Valid' if ok else 'Invalid')''')

add(id='binary-string-ops', title='Evaluate a binary operation string', topic='Strings', level='Easy',
    statement='A string alternates bits and operators, for example 1C0C1C1A0B1. Operators are A (AND), B (OR) and C (XOR). Evaluate it strictly from left to right and print the resulting bit.',
    input='One line: the expression (odd length, starting and ending with a bit).', output='0 or 1.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['1C0C1C1A0B1', '0'],
    hint='Keep a running value; read an operator and the next bit, apply it, repeat.',
    asked=[('accenture', 'Aug 2022', S['acc_pi'])],
    solution='''s=input().strip(); v=int(s[0])
for i in range(1,len(s),2):
    b=int(s[i+1]); o=s[i]
    v = v&b if o=='A' else v|b if o=='B' else v^b
print(v)''')

add(id='move-hyphens', title='Move hyphens to the front', topic='Strings', level='Easy',
    statement='Move every hyphen (-) to the front of the string, keeping all other characters in their original order.',
    input='One line: the string.', output='The new string.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['Move-Hyphens-to-Front', 'no-dash-'],
    hint='Count the hyphens, then append the remaining characters in order.',
    asked=[('accenture', 'Aug 2021', S['acc_pi'])],
    solution='''s=input().rstrip('\\n'); print('-'*s.count('-')+s.replace('-',''))''')

add(id='count-unique-chars', title='Count non-repeated characters', topic='Strings', level='Easy',
    statement='Print how many characters appear exactly once in the string (upper and lower case count as different).',
    input='One line: the string.', output='The count.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['alphaadida', 'aabb'],
    hint='Count every character, then count the ones with frequency 1.',
    asked=[('tech-mahindra', '2024', S['tm_im'])],
    solution='''s=input().rstrip('\\n'); from collections import Counter
print(sum(1 for v in Counter(s).values() if v==1))''')

add(id='equal-01-substring', title='Longest balanced binary substring', topic='Strings', level='Medium',
    statement='In a string of 0s and 1s, find the longest substring with the same number of 0s and 1s. Print its length (0 if there is none).',
    input='One line: the binary string.', output='The length.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['1101000', '111'],
    hint='Treat 0 as −1 and 1 as +1; equal prefix sums mark a balanced stretch. Store the first index of each prefix sum.',
    asked=[('capgemini', '2026 batch', S['cap_sc'])],
    solution='''s=input().strip(); first={0:-1}; t=best=0
for i,ch in enumerate(s):
    t+=1 if ch=='1' else -1
    if t in first: best=max(best,i-first[t])
    else: first[t]=i
print(best)''')

add(id='prime-string', title='Prime string check', topic='Strings', level='Easy',
    statement='A string is a prime string when both its length and the sum of the ASCII codes of its characters are prime numbers. Print Yes or No.',
    input='One line: the string (no spaces).', output='Yes or No.',
    constraints='1 ≤ length ≤ 1000.',
    samples=['ad', 'abc'],
    hint='Write one is_prime function and use it twice.',
    asked=[('capgemini', '2026 batch', S['cap_sc'])],
    solution='''def isp(n):
    if n<2: return False
    i=2
    while i*i<=n:
        if n%i==0: return False
        i+=1
    return True
s=input().strip(); print('Yes' if isp(len(s)) and isp(sum(map(ord,s))) else 'No')''')

add(id='char-run-count', title='Compress repeated letters', topic='Strings', level='Easy',
    statement='Replace each run of the same character with the character followed by the length of the run.',
    input='One line: the string.', output='The compressed string.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['aaabbcaa', 'xyz'],
    hint='Walk the string, counting how long the current character repeats.',
    asked=[('capgemini', None, S['cap_im'])],
    solution='''s=input().strip(); out=[]; i=0
while i<len(s):
    j=i
    while j<len(s) and s[j]==s[i]: j+=1
    out.append(s[i]+str(j-i)); i=j
print(''.join(out))''')

add(id='reverse-string', title='Reverse a string', topic='Strings', level='Easy',
    statement='Print the string reversed. Try it without a built-in reverse function.',
    input='One line: the string.', output='The reversed string.',
    constraints='1 ≤ length ≤ 10^5.',
    samples=['Osmania', 'a b c'],
    hint='Swap characters from both ends, or build the result from the last character backwards.',
    asked=[('tech-mahindra', None, S['tm_kg']), ('ltimindtree', None, S['lti_ci']), ('cognizant-genc', None, S['cog_lc'])],
    solution='''s=input().rstrip('\\n'); print(s[::-1])''')

add(id='longest-common-subsequence', title='Longest common subsequence', topic='Dynamic programming', level='Medium',
    statement='Print the length of the longest sequence of characters that appears in both strings in the same order (not necessarily next to each other).',
    input='Two lines, one string each.', output='The length.',
    constraints='1 ≤ length ≤ 1000.',
    samples=['ABCBDAB\nBDCABA', 'abc\ndef'],
    hint='dp[i][j] = dp[i−1][j−1] + 1 when the characters match, otherwise the larger of dp[i−1][j] and dp[i][j−1].',
    asked=[('ltimindtree', None, S['lti_fp'])],
    solution='''a=input().strip(); b=input().strip(); prev=[0]*(len(b)+1)
for x in a:
    cur=[0]
    for j,y in enumerate(b): cur.append(prev[j]+1 if x==y else max(prev[j+1],cur[j]))
    prev=cur
print(prev[-1])''')

# ---------------- Maths and bits ----------------
add(id='prime-range', title='Primes in a range', topic='Maths', level='Easy',
    statement='Read two integers L and R and print all prime numbers between them (inclusive), separated by spaces. If there are none, print -1.',
    input='One line: L and R.', output='The primes, or -1.',
    constraints='1 ≤ L ≤ R ≤ 10^6.',
    samples=['10 30', '24 28'],
    hint='Test divisibility only up to the square root of each number.',
    asked=[('ltimindtree', None, S['lti_ci']), ('tech-mahindra', None, S['tm_kg'])],
    solution='''l,r=map(int,input().split())
def isp(n):
    if n<2: return False
    i=2
    while i*i<=n:
        if n%i==0: return False
        i+=1
    return True
p=[x for x in range(l,r+1) if isp(x)]; print(*p) if p else print(-1)''')

add(id='vehicle-wheels', title='Two-wheelers and four-wheelers', topic='Maths', level='Easy',
    statement='A parking lot has V vehicles with W wheels in total. Every vehicle is a two-wheeler or a four-wheeler. Print the number of two-wheelers and four-wheelers. If no such split is possible, print INVALID.',
    input='One line: V and W.', output='Two numbers (two-wheelers, four-wheelers), or INVALID.',
    constraints='0 ≤ V, W ≤ 10^9.',
    samples=['200 540', '3 5'],
    hint='Four-wheelers = (W − 2V) / 2. It must be a whole number between 0 and V.',
    asked=[('tcs-nqt', 'Sep 2023', S['tcs_pi'])],
    solution='''v,w=map(int,input().split())
if w%2 or w<2*v or w>4*v: print('INVALID')
else:
    f=(w-2*v)//2; print(v-f, f)''')

add(id='armstrong', title='Armstrong number', topic='Maths', level='Easy',
    statement='A number is an Armstrong number if it equals the sum of its digits each raised to the number of digits (153 = 1³ + 5³ + 3³). Print YES or NO.',
    input='One line: N.', output='YES or NO.',
    constraints='0 ≤ N ≤ 10^9.',
    samples=['153', '123'],
    hint='Count the digits first, then add digit^count for each digit.',
    asked=[('hcltech', None, S['hcl_fc']), ('accenture', None, S['acc_pp'])],
    solution='''s=input().strip(); print('YES' if sum(int(d)**len(s) for d in s)==int(s) else 'NO')''')

add(id='power-of-two', title='Power of two', topic='Maths', level='Easy',
    statement='Print YES if N is a power of two (1, 2, 4, 8, …), otherwise NO.',
    input='One line: N.', output='YES or NO.',
    constraints='1 ≤ N ≤ 10^18.',
    samples=['64', '96'],
    hint='A power of two has exactly one set bit: N & (N − 1) is 0.',
    asked=[('infosys', '2022–25', S['inf_cm'])],
    solution='''n=int(input()); print('YES' if n>0 and n&(n-1)==0 else 'NO')''')

add(id='difference-of-sums', title='Difference of sums', topic='Maths', level='Easy',
    statement='Among the numbers 1 to M, add up the ones divisible by N and, separately, the ones not divisible by N. Print the absolute difference of the two sums.',
    input='One line: N and M.', output='The absolute difference.',
    constraints='1 ≤ N, M ≤ 10^6.',
    samples=['4 20', '3 10'],
    hint='Loop once, or use the formula for the sum of multiples.',
    asked=[('accenture', 'Aug 2022', S['acc_pi']), ('deloitte', None, S['del_lc'])],
    solution='''n,m=map(int,input().split())
a=sum(x for x in range(1,m+1) if x%n==0); b=m*(m+1)//2-a; print(abs(a-b))''')

add(id='number-of-carries', title='Count the carries', topic='Maths', level='Easy',
    statement='When two numbers are added digit by digit from the right, print how many times a carry happens.',
    input='One line: two non-negative integers.', output='The number of carries.',
    constraints='0 ≤ numbers ≤ 10^18.',
    samples=['451 349', '123 456'],
    hint='Add the last digits plus the previous carry; a carry happens when that is 10 or more.',
    asked=[('accenture', 'Aug 2021', S['acc_pi'])],
    solution='''a,b=map(int,input().split()); c=0; carry=0
while a or b:
    s=a%10+b%10+carry; carry=1 if s>=10 else 0; c+=carry; a//=10; b//=10
print(c)''')

add(id='decimal-to-base', title='Decimal to base B', topic='Maths', level='Easy',
    statement='Convert a non-negative decimal number N to base B (2 to 36). Use digits 0–9 and then capital letters A–Z.',
    input='One line: N and B.', output='N written in base B.',
    constraints='0 ≤ N ≤ 10^18; 2 ≤ B ≤ 36.',
    samples=['718 12', '255 2'],
    hint='Repeatedly take N mod B as the next digit from the right, then divide N by B.',
    asked=[('accenture', 'Aug 2022', S['acc_pi'])],
    solution='''n,b=map(int,input().split()); D='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'; out=''
if n==0: out='0'
while n: out=D[n%b]+out; n//=b
print(out)''')

add(id='toggle-bits', title='Toggle the bits', topic='Bits', level='Easy',
    statement='Flip every bit of N in its binary form, from the most significant 1 down to the last bit, and print the new number. For example 10 is 1010, which becomes 0101 = 5.',
    input='One line: N.', output='The number after flipping.',
    constraints='1 ≤ N ≤ 10^18.',
    samples=['10', '7'],
    hint='Build a mask of all 1s as long as N in binary, then XOR it with N.',
    asked=[('deloitte', None, S['del_lc'])],
    solution='''n=int(input()); print(n ^ ((1<<n.bit_length())-1))''')

add(id='k-set-bits', title='Numbers with K set bits', topic='Bits', level='Medium',
    statement='Count the integers from 0 to N − 1 whose binary form has exactly K ones.',
    input='One line: N and K.', output='The count.',
    constraints='1 ≤ N ≤ 10^6; 0 ≤ K ≤ 20.',
    samples=['7 2', '16 1'],
    hint='For small N, count the ones in each number with bin(x).count("1") or a bit loop.',
    asked=[('deloitte', None, S['del_lc'])],
    solution='''n,k=map(int,input().split()); print(sum(1 for x in range(n) if bin(x).count('1')==k))''')

add(id='set-bit-positions', title='Set bits and their positions', topic='Bits', level='Easy',
    statement='For N, print three values joined by #: the number of 1 bits, the position of the lowest 1 bit and the position of the highest 1 bit (positions count from 0 at the right). 10 is 1010, so the answer is 2#1#3.',
    input='One line: N.', output='count#lowest#highest',
    constraints='1 ≤ N ≤ 10^18.',
    samples=['10', '15'],
    hint='Count ones with a loop; the lowest position is where the first 1 appears from the right, the highest is bit_length − 1.',
    asked=[('tech-mahindra', '2024', S['tm_im'])],
    solution='''n=int(input()); low=(n & -n).bit_length()-1
print(f"{bin(n).count('1')}#{low}#{n.bit_length()-1}")''')

add(id='remove-digit-max', title='Remove one digit to get the largest number', topic='Strings', level='Easy',
    statement='Given a number (as text) and a digit d that appears in it, remove exactly one occurrence of d so that the remaining number is as large as possible. Print it.',
    input='First line: the number. Second line: the digit d.', output='The largest number possible.',
    constraints='2 ≤ length ≤ 100; d appears at least once.',
    samples=['1231\n1', '551\n5'],
    hint='Remove the first d that is followed by a bigger digit; if there is none, remove the last d. (Trying every occurrence also works for short numbers.)',
    asked=[('infosys', 'DSE / SP, 2023–26', S['inf_cm'])],
    solution='''s=input().strip(); d=input().strip()
print(max(s[:i]+s[i+1:] for i,ch in enumerate(s) if ch==d))''')

add(id='buzz-number', title='Buzz number', topic='Maths', level='Easy',
    statement='A Buzz number either ends with 7 or is divisible by 7. Print Buzz or Not Buzz.',
    input='One line: N.', output='Buzz or Not Buzz.',
    constraints='0 ≤ N ≤ 10^18.',
    samples=['147', '25'],
    hint='Check N % 10 == 7 or N % 7 == 0.',
    asked=[('cognizant-genc', None, S['cog_lc'])],
    solution='''n=int(input()); print('Buzz' if n%10==7 or n%7==0 else 'Not Buzz')''')


# ---------------- Infosys Specialist Programmer (SP) and Digital Specialist Engineer (DSE) ----------------
# Reported by candidates after the in-person coding rounds of 22 and 29 November 2026, plus an older
# SP/DSE practice set. Candidates remembered most of these only roughly, so each statement fixes the
# unclear rules in one clear way (written in our own words); the reference solutions were checked
# against brute force on small inputs (scripts/check-coding.py).
SP29 = ('infosys', 'SP / DSE · 29 Nov 2026', S['inf_sp_29'])
SP22 = ('infosys', 'SP / DSE · 22 Nov 2026', S['inf_sp_22'])
SPOLD = ('infosys', 'SP / DSE · earlier papers', S['inf_sp_old'])
SP6D = ('infosys', 'SP / DSE · 6 Dec 2026', S['inf_sp_6dec'])

add(id='clothes-on-rope', title='Clothes on a rope', topic='Greedy', level='Easy',
    statement='A rope is L units long and you have N clothes; cloth i is A[i] units wide. Clothes hang side by side, and each cloth needs a clip at both ends, but two neighbouring clothes share the clip between them, so K clothes need K + 1 clips. Every clip also takes 1 unit of rope. What is the largest number of clothes you can hang?',
    input='First line: N and L. Second line: N widths.', output='The largest number of clothes that fit.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ L, A[i] ≤ 10^9.',
    samples=['5 10\n2 3 5 4 6', '4 12\n4 3 2 1', '3 4\n3 5 6'],
    hint='K clothes use (sum of their widths) + K + 1 units of rope. To fit as many as possible, take the narrowest clothes first and stop when the next one does not fit.',
    asked=[SP29],
    solution='''import sys
d=list(map(int,sys.stdin.read().split())); n,L=d[0],d[1]; a=sorted(d[2:2+n])
used=0; k=0
for x in a:
    if used+x+(k+2)<=L: used+=x; k+=1
    else: break
print(k)''')

add(id='hallway-tiling', title='Hallway tiling', topic='Dynamic programming', level='Medium',
    statement='A hallway is L metres long. You cover it, end to end, with tiles 1 metre and 3 metres long. Every 3-metre tile must have a 1-metre tile right next to it (just before it or just after it). Count the different tile sequences, modulo 10^9 + 7. For L = 5 there are 4: [1, 1, 1, 1, 1], [1, 1, 3], [1, 3, 1] and [3, 1, 1].',
    input='One line: L.', output='The number of valid tile sequences modulo 10^9 + 7.',
    constraints='1 ≤ L ≤ 10^6.',
    samples=['4', '5', '7'],
    hint='Build the row left to right and remember what the last tile is: a 1, a 3 that already has a 1 before it, or a 3 that still needs a 1 after it. A 3 may not follow a 3 that is still waiting for its 1, and the row may not end with one.',
    asked=[SP29],
    solution='''import sys
L=int(sys.stdin.read().split()[0]); M=10**9+7
one=[0]*(L+1); ok=[0]*(L+1); need=[0]*(L+1)
for i in range(1,L+1):
    one[i]=1 if i==1 else (one[i-1]+ok[i-1]+need[i-1])%M
    if i>3: ok[i]=one[i-3]; need[i]=ok[i-3]
    elif i==3: need[i]=1
print((one[L]+ok[L])%M)''')

add(id='birdsong-subsequences', title='Birdsong recordings', topic='Dynamic programming', level='Hard',
    statement='A bird sings the notes of a string S, one note after another. You record exactly M of the notes, keeping their order. Between two recorded notes you may skip at most G notes, and two recorded notes in a row must be different letters. Count the ways to choose which M notes to record, modulo 10^9 + 7.',
    input='First line: S. Second line: M. Third line: G.', output='The number of ways modulo 10^9 + 7.',
    constraints='1 ≤ M ≤ |S| ≤ 2000; 0 ≤ G ≤ |S|; S has lowercase letters.',
    samples=['abca\n3\n1', 'aab\n2\n0', 'banana\n3\n1'],
    hint='Let ways[j][i] be the number of ways to record j notes ending at position i. It is the sum of ways[j − 1][p] for p from i − G − 1 to i − 1, minus the p where S[p] equals S[i]. Prefix sums (one overall, one per letter) make each step O(1), so the whole count is O(M·|S|).',
    asked=[SP29],
    solution='''import sys
t=sys.stdin.read().split(); s=t[0]; m=int(t[1]); g=int(t[2]); n=len(s); MOD=10**9+7
dp=[1]*n
for _ in range(m-1):
    pre=[0]*(n+1)
    for i in range(n): pre[i+1]=pre[i]+dp[i]
    cp={}
    for c in set(s):
        a=[0]*(n+1)
        for i in range(n): a[i+1]=a[i]+(dp[i] if s[i]==c else 0)
        cp[c]=a
    nd=[0]*n
    for i in range(n):
        lo=max(0,i-g-1)
        nd[i]=(pre[i]-pre[lo]-(cp[s[i]][i]-cp[s[i]][lo]))%MOD
    dp=nd
print(sum(dp)%MOD)''')

add(id='paper-folding', title='Minimum cost paper folding', topic='Dynamic programming', level='Hard',
    statement='A strip of paper has N squares in a row; square i weighs W[i]. You fold it along a line between two squares: the shorter side is lifted and laid over the longer side (if both sides are equal, the left side is lifted). A fold costs the total weight of the lifted side, and each square of the longer side then carries the weight that landed on it. Keep folding until the paper is a single stack one square wide. Print the minimum total cost.',
    input='First line: N. Second line: N weights.', output='The minimum total folding cost.',
    constraints='1 ≤ N ≤ 14; 1 ≤ W[i] ≤ 1000.',
    samples=['2\n3 5', '3\n1 2 3', '4\n4 1 1 4'],
    hint='Each fold leaves a shorter strip of stacked weights, and N is small. Try every fold line, recurse on the strip it leaves, and memoise the answer for each strip of weights you have already solved.',
    asked=[SP29],
    solution='''import sys
from functools import lru_cache
t=list(map(int,sys.stdin.read().split())); n=t[0]; w=tuple(t[1:1+n])
@lru_cache(None)
def f(w):
    if len(w)==1: return 0
    best=None
    for k in range(1,len(w)):
        L,R=list(w[:k]),list(w[k:])
        if len(L)<=len(R):
            cost=sum(L)
            for d in range(len(L)): R[d]+=L[len(L)-1-d]
            rest=tuple(R)
        else:
            cost=sum(R)
            for d in range(len(R)): L[len(L)-1-d]+=R[d]
            rest=tuple(L)
        c=cost+f(rest)
        if best is None or c<best: best=c
    return best
print(f(w))''')

add(id='sandwich-profit', title='Maximum profit from sandwiches', topic='Greedy', level='Easy',
    statement='You have B slices of bread and F fillings. A plain sandwich uses 2 slices and 1 filling and sells for X; a club sandwich uses 3 slices and 2 fillings and sells for Y. Make any number of each so that the total money is as large as possible.',
    input='One line: B F X Y.', output='The largest total money.',
    constraints='0 ≤ B, F ≤ 10^6; 1 ≤ X, Y ≤ 10^6.',
    samples=['6 4 3 5', '10 5 4 7', '5 1 10 20'],
    hint='Try every possible number of club sandwiches c, from 0 to min(B/3, F/2). With the bread and fillings left, make as many plain ones as you can, and keep the best total.',
    asked=[SP29],
    solution='''import sys
b,f,x,y=map(int,sys.stdin.read().split()[:4])
best=0
for c in range(min(b//3,f//2)+1):
    p=min((b-3*c)//2,f-2*c); best=max(best,p*x+c*y)
print(best)''')

add(id='loose-stones', title='Loose stones', topic='Dynamic programming', level='Medium',
    statement='Stones 1 to N lie in a line between the near bank (position 0) and the far bank (position N + 1). In the string S, 0 marks a solid stone and 1 a loose one. You can jump 1 place forward for X coins or 2 places for Y coins, but never past N + 1. If you land on a loose stone you slip back one place and stay there. Find the minimum cost to reach N + 1, or print -1 if it is impossible.',
    input='First line: N. Second line: S. Third line: X and Y.', output='The minimum cost, or -1.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ X, Y ≤ 10^4.',
    samples=['3\n010\n1 3', '4\n0110\n2 3', '2\n11\n1 1'],
    hint='A move never takes you backwards past where you started, so find the cheapest cost for positions 0, 1, 2, … in order: from p try both jumps, apply the slip, and update the place you end up.',
    asked=[SP29],
    solution='''import sys
t=sys.stdin.read().split(); n=int(t[0]); s=t[1]; x=int(t[2]); y=int(t[3])
INF=float('inf'); d=[INF]*(n+2); d[0]=0
for p in range(n+1):
    if d[p]==INF: continue
    for step,c in ((1,x),(2,y)):
        q=p+step
        if q>n+1: continue
        if 1<=q<=n and s[q-1]=='1': q-=1
        if q>p and d[p]+c<d[q]: d[q]=d[p]+c
print(d[n+1] if d[n+1]<INF else -1)''')

add(id='common-substrings', title='Count common substrings', topic='Strings', level='Medium',
    statement='Count the pairs (a substring of A, a substring of B) that are equal. Substrings at different positions count separately. For A = aba and B = ab the equal pairs are a–a (twice), b–b and ab–ab, so the answer is 4.',
    input='First line: A. Second line: B.', output='The number of equal pairs.',
    constraints='1 ≤ |A|, |B| ≤ 2000; lowercase letters.',
    samples=['aba\nab', 'aaa\naa', 'abc\nxyz'],
    hint='Let L[i][j] be the length of the longest common piece ending at A[i] and B[j]: L[i − 1][j − 1] + 1 when the letters match, else 0. Each (i, j) adds L[i][j] equal pairs, so add them all up.',
    asked=[SP29],
    solution='''import sys
a,b=sys.stdin.read().split()[:2]
prev=[0]*(len(b)+1); tot=0
for i in range(1,len(a)+1):
    cur=[0]*(len(b)+1)
    for j in range(1,len(b)+1):
        if a[i-1]==b[j-1]: cur[j]=prev[j-1]+1; tot+=cur[j]
    prev=cur
print(tot)''')

add(id='cut-the-strips', title='Cut the strips', topic='Greedy', level='Medium',
    statement='You have N strips with the given lengths. You may make at most K cuts in total, each cut splitting one strip into two. Find the largest number of pieces of length exactly L you can end up with.',
    input='First line: N K L. Second line: N strip lengths.', output='The largest number of pieces of length L.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ K ≤ 10^9; 1 ≤ L, lengths ≤ 10^9.',
    samples=['3 3 4\n8 4 6', '2 1 3\n9 7', '4 0 5\n5 10 3 5'],
    hint='Each cut gives one piece of length L, except that a strip whose length is an exact multiple of L gives its last piece free (a strip of exactly L needs no cut at all). Finish those strips first, shortest first, then spend the cuts that are left anywhere.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,k,L=t[0],t[1],t[2]; a=t[3:3+n]
mult=sorted(x//L for x in a if x%L==0)
pool=sum(x//L for x in a if x%L)
tot=0; cuts=k
for m in mult:
    if m-1<=cuts: cuts-=m-1; tot+=m
    else: pool+=m-1
print(tot+min(cuts,pool))''')

add(id='pick-cards-ends', title='Pick cards from both ends', topic='Arrays', level='Medium',
    statement='Cards with values lie in a row. Take exactly K cards, each time from the left end or the right end, with at most R cards taken from the right. Find the largest possible sum of the cards you take.',
    input='First line: N K R. Second line: N card values.', output='The largest sum.',
    constraints='1 ≤ K ≤ N ≤ 10^5; 0 ≤ R ≤ K; −10^4 ≤ values ≤ 10^4.',
    samples=['6 3 1\n1 2 3 4 5 6', '5 2 0\n9 1 1 1 8', '4 4 2\n-1 5 -2 3'],
    hint='If r cards come from the right, the other K − r come from the left. Try every r from 0 to R and use prefix sums to get each total in O(1).',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,k,r=t[0],t[1],t[2]; a=t[3:3+n]
pre=[0]
for x in a: pre.append(pre[-1]+x)
print(max(pre[k-j]+pre[n]-pre[n-j] for j in range(min(r,k)+1)))''')

add(id='bike-gears', title='Cycling the segments with gears', topic='Dynamic programming', level='Hard',
    statement='A route has N segments; segment i has a slope and a length. Your bike has gears 1 to G. Riding a segment in gear g costs |slope − g| × length. Between segments you may change gear from g to h for s × |g − h|. The starting gear is free. Find the minimum total cost.',
    input='First line: N G s. Next N lines: slope and length.', output='The minimum total cost.',
    constraints='1 ≤ N, G ≤ 2000; 0 ≤ slope, length, s ≤ 10^4.',
    samples=['3 5 2\n1 10\n5 6\n2 3', '2 3 100\n1 5\n3 5', '1 4 1\n9 2'],
    hint='dp[g] is the cheapest cost so far finishing a segment in gear g. The cheapest way to start the next segment in gear h is the minimum of dp[g] + s·|g − h| over all g; one sweep left to right and one right to left give all of these in O(G).',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,G,s=t[0],t[1],t[2]
seg=[(t[3+2*i],t[4+2*i]) for i in range(n)]
dp=[abs(seg[0][0]-g)*seg[0][1] for g in range(1,G+1)]
for sl,ln in seg[1:]:
    b=dp[:]
    for g in range(1,G): b[g]=min(b[g],b[g-1]+s)
    for g in range(G-2,-1,-1): b[g]=min(b[g],b[g+1]+s)
    dp=[b[g]+abs(sl-(g+1))*ln for g in range(G)]
print(min(dp))''')

add(id='pond-stones', title='Stepping down the pond stones', topic='Graphs', level='Medium',
    statement='An N × N grid of stones: stone (r, c) has a height and a colour. You start on any stone in the top row and want to reach any stone in the bottom row. In one jump you move to a neighbouring stone (up, down, left or right) that is strictly lower and of a different colour. Print the fewest jumps needed, or -1 if the bottom row cannot be reached.',
    input='First line: N. Next N lines: the heights. Next N lines: the colours.', output='The fewest jumps, or -1.',
    constraints='1 ≤ N ≤ 500; heights and colours are integers up to 10^9.',
    samples=['3\n9 8 7\n6 5 4\n3 2 1\n1 2 1\n2 1 2\n1 2 1', '2\n5 5\n5 5\n1 2\n2 1', '3\n9 1 9\n8 9 9\n7 9 9\n1 1 1\n2 1 1\n1 1 1'],
    hint='All jumps cost the same, so this is a shortest path by breadth-first search. Start the search from every top-row stone at once and only follow jumps that go strictly lower onto a different colour.',
    asked=[SP22],
    solution='''import sys
from collections import deque
t=list(map(int,sys.stdin.read().split())); n=t[0]
H=[t[1+i*n:1+(i+1)*n] for i in range(n)]; o=1+n*n; C=[t[o+i*n:o+(i+1)*n] for i in range(n)]
d=[[-1]*n for _ in range(n)]; q=deque()
for c in range(n): d[0][c]=0; q.append((0,c))
while q:
    r,c=q.popleft()
    for rr,cc in ((r+1,c),(r-1,c),(r,c+1),(r,c-1)):
        if 0<=rr<n and 0<=cc<n and d[rr][cc]<0 and H[rr][cc]<H[r][c] and C[rr][cc]!=C[r][c]:
            d[rr][cc]=d[r][c]+1; q.append((rr,cc))
res=[x for x in d[n-1] if x>=0]
print(min(res) if res else -1)''')

add(id='painter-buckets', title='Painter buying paint', topic='Greedy', level='Medium',
    statement='A painter paints one room a day; room i needs liters[i] litres of paint. Paint costs a per litre, or b for a big bucket of S litres. You may buy more than you need, but leftover paint cannot be used on another day. Find the minimum total cost for all the rooms.',
    input='First line: N. Second line: N litre amounts. Third line: S a b.', output='The minimum total cost.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ litres, S, a, b ≤ 10^9.',
    samples=['1\n7\n4 1 5', '1\n10\n6 2 1', '3\n5 9 12\n4 3 10'],
    hint='Each room is its own problem because paint cannot be carried over. For l litres the best plan is no buckets, ⌊l/S⌋ buckets plus single litres, or one more bucket than that; take the cheapest and add up the rooms.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; L=t[1:1+n]; S,a,b=t[1+n],t[2+n],t[3+n]
tot=0
for l in L:
    q=l//S; best=l*a
    for k in (q,q+1): best=min(best,k*b+max(0,l-k*S)*a)
    tot+=best
print(tot)''')

add(id='saplings-pots', title='Saplings and pots', topic='Greedy', level='Medium',
    statement='You have N saplings and M pots with the given widths. A sapling of width r fits a pot of width p when r ≤ p ≤ 2r. Each pot holds at most one sapling. Find the largest number of saplings you can pot.',
    input='First line: N M. Second line: N sapling widths. Third line: M pot widths.', output='The largest number of potted saplings.',
    constraints='1 ≤ N, M ≤ 10^5; 1 ≤ widths ≤ 10^9.',
    samples=['3 3\n2 3 5\n4 6 11', '2 3\n1 4\n3 2 1', '3 2\n5 5 5\n5 10'],
    hint='Sort both lists. Go through the saplings from narrowest. Pots narrower than the current sapling are too narrow for every later sapling too, so skip them; use the next pot if it is at most twice the width.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,m=t[0],t[1]; r=sorted(t[2:2+n]); p=sorted(t[2+n:2+n+m])
j=0; c=0
for x in r:
    while j<m and p[j]<x: j+=1
    if j<m and p[j]<=2*x: c+=1; j+=1
print(c)''')

add(id='loyalty-stickers', title='Café loyalty stickers', topic='Greedy', level='Medium',
    statement='A café gives a free coffee to every customer with at least R stickers. Customer i has s[i] stickers and may be given at most e[i] bonus stickers. The café has B bonus stickers in total. Find the largest number of customers who can get a free coffee.',
    input='First line: N. Next N lines: s[i] and e[i]. Last line: R and B.', output='The largest number of free coffees.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ s[i], e[i] ≤ 10^9; 1 ≤ R, B ≤ 10^14.',
    samples=['4\n5 2\n3 1\n8 0\n1 9\n6 5', '3\n0 10\n0 10\n0 10\n4 9'],
    hint='Customers who already have R stickers cost nothing. Any other customer costs R − s[i] bonus stickers, or cannot be helped if that is more than e[i]. Help the cheapest ones first until the bonus stickers run out. Use 64-bit integers.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]
R,B=t[1+2*n],t[2+2*n]; cnt=0; need=[]
for i in range(n):
    s,e=t[1+2*i],t[2+2*i]
    if s>=R: cnt+=1
    elif R-s<=e: need.append(R-s)
for x in sorted(need):
    if x>B: break
    B-=x; cnt+=1
print(cnt)''')

add(id='domino-squares', title='Dominoes with separated squares', topic='Dynamic programming', level='Hard',
    statement='Tile a 2 × N board completely with 1 × 2 dominoes (placed either way) and 1 × 1 squares, so that no two 1 × 1 squares share a side. Count the tilings modulo 10^9 + 7.',
    input='One line: N.', output='The number of tilings modulo 10^9 + 7.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['1', '2', '3', '5'],
    hint='Fill the board column by column. Remember which cells of the next column are already covered by horizontal dominoes, and which rows of the current column hold a square: a square may not sit beside a square in the previous column, and the two cells of one column may not both be squares.',
    asked=[SP22],
    solution='''import sys
n=int(sys.stdin.read().split()[0]); MOD=10**9+7
dp={(0,0):1}
for col in range(n):
    nd={}
    for (inc,pm),w in dp.items():
        free=[r for r in (0,1) if not inc>>r&1]
        opts=[(0,0)] if len(free)==2 else []
        stack=[(0,0,0)]
        while stack:
            i,out,mono=stack.pop()
            if i==len(free): opts.append((out,mono)); continue
            r=free[i]
            if not pm>>r&1: stack.append((i+1,out,mono|1<<r))
            if col<n-1: stack.append((i+1,out|1<<r,mono))
        for st in opts:
            if st[1]==3: continue
            nd[st]=(nd.get(st,0)+w)%MOD
    dp=nd
print(sum(w for (o,m),w in dp.items() if o==0)%MOD)''')

add(id='speaker-selection', title='Choosing conference speakers', topic='Greedy', level='Medium',
    statement='N people want to speak at a conference; each has a rating and a topic. Choose at most K speakers so that no topic is chosen more than Q times and the total rating is as large as possible.',
    input='First line: N. Next N lines: rating and topic. Last line: K and Q.', output='The largest total rating.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ K, Q ≤ N; 1 ≤ rating ≤ 10^9.',
    samples=['5\n9 1\n8 1\n7 2\n5 1\n4 3\n3 1', '4\n10 1\n9 1\n8 1\n1 2\n3 2'],
    hint='Go from the highest rating down, skipping anyone whose topic is already used Q times, until you have K speakers. Both limits only count people, so this greedy choice is always optimal.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; sp=[(t[1+2*i],t[2+2*i]) for i in range(n)]; k,q=t[1+2*n],t[2+2*n]
used={}; tot=0; c=0
for r,tp in sorted(sp,reverse=True):
    if c==k: break
    if used.get(tp,0)<q: used[tp]=used.get(tp,0)+1; tot+=r; c+=1
print(tot)''')

add(id='two-ships', title='Loading two ships', topic='Dynamic programming', level='Hard',
    statement='N containers with the given weights are loaded one by one, each onto ship A or ship B. Ship A can carry at most CA and ship B at most CB. When everything is loaded, the difference between the two ships\' totals must be less than D. Count the ways to load the containers, modulo 10^9 + 7.',
    input='First line: N. Second line: N weights. Third line: CA CB D.', output='The number of ways modulo 10^9 + 7.',
    constraints='1 ≤ N ≤ 100; 1 ≤ weights ≤ 1000; 1 ≤ CA, CB ≤ 10^5; 1 ≤ D ≤ 10^5.',
    samples=['3\n1 2 3\n4 4 1', '4\n2 2 2 2\n6 6 3', '2\n5 1\n3 10 100'],
    hint='Loads only grow, so the capacity limits just have to hold at the end. Let ways[a] be the number of ways to load the first i containers with ship A carrying a (ship B carries the rest); then add up the a whose difference from the other ship is under D.',
    asked=[SP22],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; w=t[1:1+n]; ca,cb,d=t[1+n],t[2+n],t[3+n]
MOD=10**9+7; tot=sum(w)
dp=[0]*(ca+1); dp[0]=1; pre=0
for x in w:
    nd=[0]*(ca+1)
    for a in range(ca+1):
        if dp[a]:
            if a+x<=ca: nd[a+x]=(nd[a+x]+dp[a])%MOD
            if pre-a+x<=cb: nd[a]=(nd[a]+dp[a])%MOD
    dp=nd; pre+=x
print(sum(dp[a] for a in range(ca+1) if abs(2*a-tot)<d)%MOD)''')

# Older SP / DSE practice set (rewritten; several answers that circulate for these are wrong).
add(id='defeat-monsters', title='Maximum monsters defeated', topic='Greedy', level='Medium',
    statement='You start with E experience points. Monster i needs at least power[i] points to beat, and beating it gives you bonus[i] more points. If you fight a monster you cannot beat, you lose. You may fight the monsters in any order. What is the largest number you can defeat?',
    input='First line: N and E. Second line: N powers. Third line: N bonuses.', output='The largest number of monsters defeated.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ E, power[i], bonus[i] ≤ 10^9.',
    samples=['3 1\n1 2 10\n1 1 5', '2 5\n6 5\n3 4', '1 0\n1\n5'],
    hint='Bonuses never lower your points, so fight the weakest monsters first: sort by power and stop at the first one you cannot beat. Use 64-bit integers for the points.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,e=t[0],t[1]
ms=sorted(zip(t[2:2+n],t[2+n:2+2*n])); c=0
for p,b in ms:
    if e<p: break
    e+=b; c+=1
print(c)''')

add(id='divisor-chains', title='Arrays where each element divides the next', topic='Dynamic programming', level='Medium',
    statement='Count the arrays of length K whose values are all between 1 and N and in which every element divides the next one. Print the count modulo 10^9 + 7.',
    input='One line: N and K.', output='The number of arrays modulo 10^9 + 7.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ K ≤ 100.',
    samples=['3 2', '2 3', '6 3'],
    hint='Let ways[v] be the number of arrays so far that end in v. To add an element, add ways[v] to every multiple of v. That loop costs about N·log N, so the whole count is about K·N·log N.',
    asked=[SPOLD],
    solution='''import sys
n,k=map(int,sys.stdin.read().split()[:2]); MOD=10**9+7
dp=[0]+[1]*n
for _ in range(k-1):
    nd=[0]*(n+1)
    for v in range(1,n+1):
        if dp[v]:
            for m in range(v,n+1,v): nd[m]=(nd[m]+dp[v])%MOD
    dp=nd
print(sum(dp)%MOD)''')

add(id='lis-bitwise', title='Longest increasing subsequence with a bit rule', topic='Dynamic programming', level='Medium',
    statement='Find the length of the longest strictly increasing subsequence of A in which every two neighbouring chosen values x and y satisfy (x AND y) × 2 < (x OR y), where AND and OR are bitwise.',
    input='First line: N. Second line: N integers.', output='The length of the longest such subsequence.',
    constraints='1 ≤ N ≤ 2000; 0 ≤ A[i] ≤ 10^9.',
    samples=['5\n15 6 5 12 1', '4\n1 2 3 4', '3\n7 7 7'],
    hint='Use the classic O(N²) method: best[i] = 1 + the largest best[j] over j < i where A[j] < A[i] and the bit rule holds for A[j] and A[i].',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; a=t[1:1+n]
best=[1]*n
for i in range(n):
    for j in range(i):
        if a[j]<a[i] and (a[j]&a[i])*2<(a[j]|a[i]) and best[j]+1>best[i]: best[i]=best[j]+1
print(max(best))''')

add(id='binary-ugliness', title='Make a binary string as small as possible', topic='Greedy', level='Hard',
    statement='A binary string S of length N stands for a number. You have CASH coins. Swapping any two characters costs A coins and flipping one character costs B coins; you can only do an operation you can pay for. Make the number as small as possible and print it modulo 10^9 + 7.',
    input='First line: N. Second line: S. Third line: CASH A B.', output='The smallest number modulo 10^9 + 7.',
    constraints='1 ≤ N ≤ 1000; 0 ≤ CASH ≤ 10^9; 1 ≤ A, B ≤ 10^9.',
    samples=['5\n11010\n4 1 3', '4\n1000\n2 1 5', '3\n111\n0 1 1', '6\n101101\n5 2 3'],
    hint='Only the highest 1s matter. With w swaps and f flips (w·A + f·B ≤ CASH), the best you can do is clear the top w + f ones and drop the w swapped ones onto the lowest 0s. For each w, use as many flips as the coins allow, and keep the smallest result.',
    asked=[SPOLD],
    solution='''import sys
t=sys.stdin.read().split(); n=int(t[0]); s=t[1]; cash,A,B=int(t[2]),int(t[3]),int(t[4])
ones=[i for i,ch in enumerate(s) if ch=='1']; zeros=[i for i,ch in enumerate(s) if ch=='0']
best=None
for w in range(len(ones)+1):
    if w*A>cash or w>len(zeros): break
    f=min(len(ones)-w,(cash-w*A)//B)
    gone=set(ones[:w+f]); bits=[1 if ch=='1' and i not in gone else 0 for i,ch in enumerate(s)]
    for i in zeros[len(zeros)-w:]: bits[i]=1
    v=int(''.join(map(str,bits)),2)
    if best is None or v<best: best=v
print(best%(10**9+7))''')

add(id='max-xor-half', title='Largest XOR using at most half the numbers', topic='Bits', level='Hard',
    statement='You are given N numbers, where N is even. Choose at most N/2 of them (from any positions) so that the XOR of the chosen numbers is as large as possible. Print that XOR.',
    input='First line: N. Second line: N integers.', output='The largest XOR.',
    constraints='2 ≤ N ≤ 120, N even; 1 ≤ A[i] < 2^14.',
    samples=['2\n1 2', '4\n2 4 6 8', '6\n1 2 4 8 16 3'],
    hint='For every XOR value you can make, keep the fewest numbers needed to make it, adding the numbers one at a time like a 0/1 knapsack (the values fit in 2^14 slots). At the end take the largest value that needs at most N/2 numbers.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; a=t[1:1+n]
best={0:0}
for x in a:
    nb=dict(best)
    for v,c in best.items():
        u=v^x
        if nb.get(u,10**9)>c+1: nb[u]=c+1
    best=nb
print(max(v for v,c in best.items() if c<=n//2))''')

add(id='max-xor-sum', title='Best x for the largest XOR-sum', topic='Bits', level='Hard',
    statement='Given an array A and a limit K, find the x between 0 and K that makes (x XOR A[1]) + (x XOR A[2]) + … + (x XOR A[N]) as large as possible, and print that largest sum.',
    input='First line: N and K. Second line: N integers.', output='The largest XOR-sum.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ K, A[i] ≤ 10^9.',
    samples=['3 7\n1 2 3', '2 0\n5 9', '4 10\n8 8 1 0'],
    hint='Bit b of x adds 2^b times the number of A values that differ from x in that bit. Without a limit you set bit b exactly when most A values have a 0 there. With the limit, try x = K and, for each 1 bit of K, x = K’s higher bits, a 0 at that bit, and the best free choice below it.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,k=t[0],t[1]; a=t[2:2+n]
B=31; ones=[sum(x>>b&1 for x in a) for b in range(B)]
def val(x): return sum(((n-ones[b]) if x>>b&1 else ones[b])<<b for b in range(B))
free=sum(1<<b for b in range(B) if n-ones[b]>ones[b])
cands=[k]+[((k>>(i+1))<<(i+1))|(free&((1<<i)-1)) for i in range(B) if k>>i&1]
print(max(val(x) for x in cands))''')

add(id='same-digit-base', title='Smallest base with all digits equal', topic='Maths', level='Medium',
    statement='For a number M, find the smallest base B ≥ 2 in which every digit of M is the same. For example, 63 is 333 in base 4.',
    input='One line: M.', output='The smallest such base.',
    constraints='1 ≤ M ≤ 10^12.',
    samples=['63', '41', '7', '2'],
    hint='If M has three or more digits in base B then B² ≤ M, so only about √M bases need checking one by one. Beyond that M has two equal digits, M = d·(B + 1) with d < B, so try the divisors d of M; if nothing works, base M + 1 makes M a single digit.',
    asked=[SPOLD],
    solution='''import sys
m=int(sys.stdin.read().split()[0])
def same(m,b):
    d=m%b
    while m:
        if m%b!=d: return False
        m//=b
    return True
ans=None; b=2
while b*b<=m:
    if same(m,b): ans=b; break
    b+=1
if ans is None:
    c=[m//d-1 for d in range(1,int(m**0.5)+2) if m%d==0 and m//d-1>d and (m//d-1)**2>m]
    ans=min(c) if c else m+1
print(ans)''')

add(id='vacation-days', title='Longest holiday after cancelling', topic='Arrays', level='Medium',
    statement='Days are numbered 1 to N, and M of them have an appointment. You may cancel at most K appointments. Find the longest run of consecutive days without an appointment you can get.',
    input='First line: N M K. Second line: the M appointment days.', output='The longest run of free days.',
    constraints='1 ≤ N ≤ 10^9; 1 ≤ M ≤ 10^5; 0 ≤ K ≤ M; days are distinct.',
    samples=['10 3 1\n3 6 8', '7 2 0\n1 7', '5 2 2\n2 4'],
    hint='Cancel K appointments that sit next to each other in sorted order. Add day 0 and day N + 1 as walls; the run between p[i] and p[i + K + 1] then has p[i + K + 1] − p[i] − 1 free days. Take the largest.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,m,k=t[0],t[1],t[2]; p=[0]+sorted(t[3:3+m])+[n+1]
print(n if k>=m else max(p[i+k+1]-p[i]-1 for i in range(len(p)-k-1)))''')

add(id='terrain-digging', title='Digging the road downhill', topic='Greedy', level='Medium',
    statement='A road crosses N segments with heights L[1..N]. The heights must become strictly decreasing from left to right, and they can only be lowered. On day d (d = 1, 2, 3, …) the team lowers every segment you choose that day by 2^(d − 1) metres. Find the minimum number of days needed.',
    input='First line: N. Second line: N heights.', output='The minimum number of days.',
    constraints='1 ≤ N ≤ 10^5; heights fit in a 32-bit integer.',
    samples=['3\n3 3 3', '4\n9 5 7 1', '3\n5 4 1'],
    hint='Lower each segment only as much as you must: going left to right, the new height is min(its height, the previous new height − 1). If the largest drop is R, the answer is the smallest T with 2^T − 1 ≥ R, because any drop up to 1 + 2 + … + 2^(T − 1) is a sum of different days.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]; h=t[1:1+n]
need=0; cur=h[0]
for x in h[1:]:
    nx=min(x,cur-1); need=max(need,x-nx); cur=nx
days=0
while (1<<days)-1<need: days+=1
print(days)''')

add(id='mountain-array', title='Fewest changes to make a mountain', topic='Arrays', level='Medium',
    statement='A mountain array rises by exactly 1 per step from both ends towards the middle, with equal values at matching distances from the two ends, for example 1 2 3 2 1 or 6 7 8 8 7 6. Find the fewest elements you must change to turn the array into a mountain (values may become zero or negative).',
    input='First line: N. Second line: N integers.', output='The fewest changes.',
    constraints='1 ≤ N ≤ 10^5; |A[i]| ≤ 10^9.',
    samples=['5\n1 2 3 2 1', '5\n1 2 4 2 1', '6\n3 4 5 9 4 3', '4\n1 1 1 1'],
    hint='In a mountain, A[i] = base + min(i, N − 1 − i). Work out the base each element implies; keep the base that the most elements agree on, and the answer is N minus that count.',
    asked=[SPOLD],
    solution='''import sys
from collections import Counter
t=list(map(int,sys.stdin.read().split())); n=t[0]; a=t[1:1+n]
c=Counter(a[i]-min(i,n-1-i) for i in range(n))
print(n-max(c.values()))''')

add(id='equal-pieces', title='Most identical pieces', topic='Strings', level='Easy',
    statement='You may rearrange the letters of S in any order, then cut it into pieces that are all identical. What is the largest number of pieces you can get?',
    input='One line: S.', output='The largest number of identical pieces.',
    constraints='1 ≤ |S| ≤ 10^5; lowercase letters.',
    samples=['aabbcc', 'abcabcabc', 'zzzz', 'ab'],
    hint='Every piece must hold the same number of each letter, so the number of pieces divides every letter count. The answer is the GCD of the letter counts.',
    asked=[SPOLD],
    solution='''import sys
from math import gcd
from collections import Counter
g=0
for v in Counter(sys.stdin.read().split()[0]).values(): g=gcd(g,v)
print(g)''')

add(id='gym-tired', title='Fewest exercises to get tired', topic='Greedy', level='Easy',
    statement='You start with E energy. Exercise i uses A[i] energy, and each exercise can be done at most twice. You are tired when your energy reaches 0 or less. Find the fewest exercises needed to get tired, or -1 if doing every exercise twice is not enough.',
    input='First line: E. Second line: N. Third line: N values.', output='The fewest exercises, or -1.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ E, A[i] ≤ 10^9.',
    samples=['6\n2\n1 2', '10\n3\n1 5 2', '100\n2\n3 4'],
    hint='Do the most draining exercise first (twice), then the next one, and so on, until the total reaches E.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); e,n=t[0],t[1]; a=sorted(t[2:2+n],reverse=True)
c=0; ans=-1
for x in a:
    for _ in range(2):
        e-=x; c+=1
        if e<=0 and ans<0: ans=c
print(ans)''')

add(id='heroes-villains', title='Heroes against villains', topic='Sorting and searching', level='Medium',
    statement='M heroes each start with health H; N villains stand in a line with healths V[1..N]. The heroes fight the villains in order, one hero at a time. If the hero\'s health is more than the villain\'s, the villain is defeated and the hero loses that much health. If it is less, the hero is out and the villain stays. If they are equal, both are out. Remove the fewest villains from the front so that every remaining villain is defeated.',
    input='First line: N M H. Second line: N villain healths.', output='The fewest villains to remove from the front.',
    constraints='1 ≤ N, M ≤ 10^5; 1 ≤ H, V[i] ≤ 10^9.',
    samples=['4 2 10\n5 7 3 4', '3 1 5\n10 1 1', '2 3 4\n1 2'],
    hint='Removing more villains from the front never hurts, so binary-search the number removed and simulate the fights for each guess. That is O(N log N) in all.',
    asked=[SPOLD],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,m,H=t[0],t[1],t[2]; v=t[3:3+n]
def win(s):
    heroes=m; h=H; i=s
    while i<n:
        if heroes==0: return False
        if h>v[i]: h-=v[i]; i+=1
        elif h==v[i]: heroes-=1; h=H; i+=1
        else: heroes-=1; h=H
    return True
lo,hi=0,n
while lo<hi:
    mid=(lo+hi)//2
    if win(mid): hi=mid
    else: lo=mid+1
print(lo)''')

add(id='street-blocks', title='Painting the street in blocks', topic='Greedy', level='Easy',
    statement='A street has N houses in a row and you have K colours, numbered 1 to K. A block is a longest stretch of neighbouring houses painted the same colour. Paint every house so that the street has exactly R blocks and every block has at least 2 houses. Print the colour of each house from left to right. If several colourings work, print the lexicographically smallest one (compare house by house and prefer the smaller colour). If no colouring works, print -1.',
    input='One line: N K R.', output='N colours separated by spaces, or -1.',
    constraints='1 ≤ N ≤ 10^4; 1 ≤ K ≤ 10^5; 1 ≤ R ≤ 10^4.',
    samples=['5 2 2', '6 3 3', '5 4 3', '7 1 1', '4 1 2'],
    hint='R blocks of at least 2 houses need 2R ≤ N, and two or more blocks need at least 2 colours (neighbouring blocks must differ). For the smallest colouring only colours 1 and 2 are ever needed, alternating. Make the first block (colour 1) as long as possible, N − 2(R − 1) houses, and give every later block exactly 2 houses, so colour 1 comes back as early as it can.',
    asked=[SP6D],
    solution='''n,k,r=map(int,input().split())
if 2*r>n or (r>1 and k<2): print(-1)
else:
    out=[1]*(n-2*(r-1))
    for b in range(1,r): out+=[1 if b%2==0 else 2]*2
    print(*out)''')

add(id='choir-rows', title='Arranging the choir', topic='Greedy', level='Easy',
    statement='A choir director has N students; student i has height H[i]. The students stand in rows of exactly w students each. Every student in a row must be at least g taller than the tallest student of the row in front of it. Each student can be used at most once, and students may be left out. What is the largest number of rows the director can make?',
    input='First line: N w g. Second line: N heights.', output='The largest number of rows (0 if not even one row fits).',
    constraints='1 ≤ w ≤ N ≤ 10^5; 0 ≤ g ≤ 10^9; 1 ≤ H[i] ≤ 10^9.',
    samples=['6 2 2\n1 2 3 4 5 6', '7 3 1\n5 5 5 6 6 6 7', '5 2 10\n1 2 3 4 5', '3 4 0\n1 2 3'],
    hint='Sort the heights. Build the rows from the front: the front row should be the w shortest students, because that makes its tallest student as short as possible and leaves the most room for the rows behind. Each next row is the w shortest students left that are at least (tallest of the last row) + g tall.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,w,g=t[0],t[1],t[2]; h=sorted(t[3:3+n])
rows=0; i=0; need=None
while True:
    while i<n and need is not None and h[i]<need: i+=1
    if i+w>n: break
    rows+=1; need=h[i+w-1]+g; i+=w
print(rows)''')

add(id='two-photos-frame', title='Two photos in one frame', topic='Sorting and searching', level='Easy',
    statement='You have N photographs of the same height; photograph i has a score S[i] and a width W[i]. A frame holds photographs side by side with a total width of at most L. Choose exactly two different photographs that fit in the frame together and print the largest total score of the two. If no two photographs fit, print -1.',
    input='First line: N L. Second line: N scores. Third line: N widths.', output='The largest total score of two photographs that fit, or -1.',
    constraints='2 ≤ N ≤ 20000; 1 ≤ S[i], W[i] ≤ 10^6; 1 ≤ L ≤ 2 × 10^6.',
    samples=['4 9\n7 10 4 6\n5 6 3 4', '4 6\n7 10 4 6\n5 6 3 4', '3 4\n8 8 1\n2 2 2'],
    hint='Checking every pair is N²/2 = 2 × 10^8 pairs, too slow. Sort the photographs by width. For each photograph, its partner must be one of the narrower ones with width at most L − its width; binary search finds how far that goes, and a running best score over the sorted list (prefix maximum) gives the best partner at once.',
    asked=[SP6D],
    solution='''import sys,bisect
t=list(map(int,sys.stdin.read().split())); n,L=t[0],t[1]
p=sorted(zip(t[2+n:2+2*n],t[2:2+n])); ws=[w for w,_ in p]
pre=[]; best=-1
for j,(w,sc) in enumerate(p):
    k=min(j,bisect.bisect_right(ws,L-w))
    if k>0: best=max(best,pre[k-1]+sc)
    pre.append(max(pre[-1],sc) if pre else sc)
print(best)''')


add(id='least-change', title='Paying with the least change', topic='Greedy', level='Medium',
    statement='A market has N stalls and you must buy one item at every stall, in any order you like; the item at stall i costs P[i] rupees. You carry as many ₹5 notes as you need and C coins of ₹1. At a stall you may pay with any notes and coins you have. If you pay more than the price, the shopkeeper gives the difference back in ₹1 coins, and you can spend those coins at later stalls. Print the smallest total number of coins you can receive as change over all the stalls.',
    input='First line: N C. Second line: N prices.', output='The smallest total number of coins received as change.',
    constraints='1 ≤ N ≤ 20000; 1 ≤ P[i] ≤ 10^4; 0 ≤ C ≤ 10^5.',
    samples=['5 4\n9 21 6 11 16', '3 0\n12 7 20', '2 0\n10 15', '4 1\n3 8 4 14'],
    hint='Only P[i] mod 5 matters. A stall with remainder r > 0 is paid either exactly with r coins (no change) or with notes only (5 − r coins back). The order is yours, so collect change first and spend later. If k stalls are paid with notes only, you need C + 5k ≥ the sum of all remainders, so k = ceil((sum − C) / 5); give that job to the stalls with the largest remainders.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,c=t[0],t[1]
r=[p%5 for p in t[2:2+n] if p%5]
k=max(0,-(-(sum(r)-c)//5))
print(sum(sorted(5-x for x in r)[:k]))''')

add(id='street-lamps', title='Spacing the street lamps', topic='Sorting and searching', level='Medium',
    statement='There are N lamps on a straight road and lamp i stands at position P[i]. They must be moved so that their final places are x, x + G, x + 2G, ..., x + (N - 1)G for some integer x of your choice (x may be negative). Moving a lamp by one unit costs 1. Lamps may pass each other, and any lamp may take any of the final places. Print the minimum total cost.',
    input='First line: N G. Second line: N positions.', output='The minimum total cost.',
    constraints='1 ≤ N ≤ 10^4; 0 ≤ P[i] ≤ 10^4; 1 ≤ G ≤ 10.',
    samples=['2 3\n0 5', '3 2\n1 2 3', '3 6\n4 16 10', '4 1\n9 0 5 5'],
    hint='Lamps may pass each other, so sort them: the i-th smallest lamp goes to x + i·G. Its cost is |P[i] − i·G − x|, so you want x to be the middle (median) of the numbers P[i] − i·G.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,g=t[0],t[1]
p=sorted(t[2:2+n]); b=sorted(p[i]-i*g for i in range(n)); m=b[n//2]
print(sum(abs(v-m) for v in b))''')

add(id='half-fare-pass', title='The half-fare train pass', topic='Dynamic programming', level='Medium',
    statement='A student starts with M rupees and travels for N days. On day i they first receive pay[i], and then must pay the hostel fee H and the train fare fare[i]. A train pass costs C and can be bought at most once, on any day; its cost is paid on the day it is bought. From that day on (that day included) every train fare is halved, rounded up. The money must never be negative at the end of any day. Print the maximum money left after day N, or -1 if the student cannot finish all N days.',
    input='First line: N M H C. Second line: N pay values. Third line: N fares.', output='The maximum money left after the last day, or -1.',
    constraints='1 ≤ N ≤ 20000; 0 ≤ pay[i], fare[i], H ≤ 10^4; 0 ≤ M ≤ 10^6; 0 ≤ C ≤ 10^9.',
    samples=['3 10 2 6\n5 5 5\n8 8 8', '2 20 1 50\n3 3\n4 4', '1 0 5 1\n4\n3', '4 12 2 3\n6 1 8 2\n9 7 10 6'],
    hint='Without the pass, the money after day i is a running total. If you buy the pass on day d, the days before d follow that running total, and from day d on the fares are halved and C is paid once. Try every d, and use prefix totals and a suffix minimum so each d is checked in O(1).',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,m,h,c=t[0],t[1],t[2],t[3]
pay=t[4:4+n]; fare=t[4+n:4+2*n]
INF=float('inf')
pre=[m]
for i in range(n): pre.append(pre[-1]+pay[i]-h-fare[i])
ok=[True]*(n+1)
for i in range(1,n+1): ok[i]=ok[i-1] and pre[i]>=0
ok[0]=m>=0
q=[0]
for i in range(n): q.append(q[-1]+pay[i]-h-(fare[i]+1)//2)
suf=[INF]*(n+2)
for j in range(n,0,-1): suf[j]=min(suf[j+1],q[j])
best=pre[n] if ok[n] else -1
for d in range(1,n+1):
    if not ok[d-1]: break
    base=pre[d-1]-c-q[d-1]
    if suf[d]+base>=0: best=max(best,base+q[n])
print(best)''')

add(id='arcade-credits', title='Arcade knockout credits', topic='Greedy', level='Medium',
    statement='N players join an arcade knockout. Player i has a unique skill S[i] and C[i] game credits. Any two players who are still in can play a match, and you choose who plays whom. Each of the two spends 1 credit for the match. The player with the lower skill always loses and leaves. A player with no credit left can play only after buying one. Print the minimum number of extra credits that must be bought so that exactly one winner remains.',
    input='First line: N. Second line: N skills. Third line: N credits.', output='The minimum number of extra credits to buy.',
    constraints='1 ≤ N ≤ 20000; 1 ≤ S[i] ≤ 10^9, all different; 0 ≤ C[i] ≤ 10^5.',
    samples=['3\n9 5 7\n2 1 1', '3\n1 2 3\n0 0 0', '3\n4 8 6\n3 0 0', '1\n5\n0'],
    hint='There are N − 1 matches, so 2(N − 1) credits are used in total. Sort by skill. Every player except the strongest plays exactly one losing match, and a player can win only against someone weaker, so the k weakest players win at most k − 1 matches between them. Work from the weakest up and count how many credits can really be used.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]
pl=sorted(zip(t[1:1+n],t[1+n:1+2*n]))
used=0; wins=0
for i,(s,c) in enumerate(pl):
    if i<n-1: spare=max(c-1,0); loss=min(c,1)
    else: spare=c; loss=0
    w=min(spare,i-wins); wins+=w; used+=loss+w
print(2*(n-1)-used)''')

add(id='canoe-balance', title='Balancing the canoe', topic='Dynamic programming', level='Medium',
    statement='A group is getting into a canoe. Person i is described by a family F[i] and a weight W[i]. Everyone must sit either in the front or in the back. At most one member of each family can sit in the front; any number of people, from any family, can sit in the back. Print the smallest possible absolute difference between the total weight in the front and the total weight in the back.',
    input='First line: N. Then N lines, each with a family and a weight.', output='The smallest possible weight difference.',
    constraints='1 ≤ N ≤ 200; 1 ≤ F[i] ≤ 200; 1 ≤ W[i] ≤ 100.',
    samples=['1\n1 5', '4\n1 3\n1 3\n2 5\n2 1', '2\n1 4\n2 4', '5\n1 6\n1 2\n2 7\n3 3\n3 3'],
    hint='If the front weighs F and everyone weighs T together, the difference is |T − 2F|, so you want F as close to T/2 as possible. For each family you may choose nobody for the front, or one of its members. Keep the set of front weights you can reach (at most T ≤ 20000) and update it family by family.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n=t[0]
fam={}; tot=0
for i in range(n):
    f,w=t[1+2*i],t[2+2*i]; fam.setdefault(f,[]).append(w); tot+=w
reach=1
for ws in fam.values():
    new=reach
    for w in set(ws): new|=reach<<w
    reach=new
best=tot
for f in range(tot+1):
    if reach>>f&1: best=min(best,abs(tot-2*f))
print(best)''')

add(id='keyframes', title='Choosing the keyframes', topic='Dynamic programming', level='Hard',
    statement='A video has N frames and frame i has brightness B[i]. To compress it you choose exactly K keyframes, and the first frame must be one of them. A keyframe costs 0. Every other frame costs the absolute difference between its brightness and the brightness of the most recent keyframe before it. Print the minimum total cost.',
    input='First line: N K. Second line: N brightness values.', output='The minimum total cost.',
    constraints='1 ≤ N ≤ 200; 1 ≤ K ≤ N; 1 ≤ B[i] ≤ 10^4.',
    samples=['5 2\n1 6 9 9 9', '5 2\n10 12 15 11 20', '3 3\n4 9 2', '6 3\n5 1 9 2 8 3'],
    hint='The keyframes cut the video into K segments, and each segment starts with its keyframe. A segment from frame i to frame j costs the sum of |B[t] − B[i]| for t after i. Let dp[k][j] be the cheapest way to cover the first j frames with k keyframes: try every start i of the last segment.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,k=t[0],t[1]; b=t[2:2+n]
INF=float('inf')
cost=[[0]*(n+1) for _ in range(n+1)]
for i in range(n):
    s=0
    for j in range(i+1,n+1):
        s+=abs(b[j-1]-b[i]); cost[i][j]=s
dp=[[INF]*(n+1) for _ in range(k+1)]
dp[0][0]=0
for a in range(1,k+1):
    for j in range(a,n+1):
        dp[a][j]=min(dp[a-1][i]+cost[i][j] for i in range(a-1,j))
print(dp[k][n])''')

add(id='bead-pieces', title='Splitting the bead string', topic='Dynamic programming', level='Hard',
    statement='A string has N beads and bead i has colour C[i]. Cut it into consecutive pieces, each with at least A and at most B beads. A piece is balanced if every colour in it appears an even number of times. A balanced piece costs 1 and any other piece costs P. Print the minimum total cost of cutting the whole string, or -1 if it cannot be cut into pieces of allowed lengths.',
    input='First line: N A B P. Second line: N colours.', output='The minimum total cost, or -1.',
    constraints='1 ≤ N ≤ 20000; 1 ≤ C[i] ≤ 30; 1 ≤ A ≤ B ≤ N; 1 ≤ P ≤ 10^4.',
    samples=['2 1 2 5\n7 7', '3 2 2 5\n1 2 1', '5 1 4 10\n1 2 2 1 3', '6 2 3 4\n1 1 2 3 3 2'],
    hint='Let dp[j] be the cheapest way to cut the first j beads: try every allowed last piece length. To test a piece quickly, keep a bit mask where bit c says colour c has appeared an odd number of times so far. A piece is balanced exactly when the masks at its two ends are equal.',
    asked=[SP6D],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,a,b,p=t[0],t[1],t[2],t[3]; c=t[4:4+n]
INF=float('inf')
mask=[0]*(n+1)
for i in range(n): mask[i+1]=mask[i]^(1<<c[i])
dp=[INF]*(n+1); dp[0]=0
for j in range(a,n+1):
    best=INF
    for L in range(a,min(b,j)+1):
        v=dp[j-L]
        if v<INF:
            v+=1 if mask[j]==mask[j-L] else p
            if v<best: best=v
    dp[j]=best
print(dp[n] if dp[n]<INF else -1)''')

# ---------------- TCS NQT Advanced Coding practice (written for this site) ----------------
# Not reported questions: harder problems in the style PrepInsta describes for the Advanced Coding
# section (2 problems in 90 minutes; input as numbers on lines, one answer printed). Used by the TCS
# Advanced Coding papers; checked against brute force in scripts/check-coding.py.
add(id='date-after-days', title='The date after N days', topic='Maths', level='Medium',
    statement='Given a date in the form dd.mm.yyyy and a number N, print the date N days later in the same form. Use the usual calendar: a year is a leap year if it is divisible by 4, except years divisible by 100 that are not divisible by 400.',
    input='First line: the date dd.mm.yyyy. Second line: N.', output='The date N days later, as dd.mm.yyyy.',
    constraints='The year is from 1900 to 2100; 0 ≤ N ≤ 10^6.',
    samples=['28.02.2024\n1', '31.12.2025\n1', '15.08.2026\n200'],
    hint='Either use your language\'s date library, or step forward month by month: subtract the days left in the current month from N until N fits inside a month, remembering February has 29 days in a leap year.',
    asked=[],
    solution='''import sys, datetime
t=sys.stdin.read().split(); d,m,y=map(int,t[0].split('.')); n=int(t[1])
x=datetime.date(y,m,d)+datetime.timedelta(days=n)
print(f"{x.day:02d}.{x.month:02d}.{x.year:04d}")''')

add(id='stock-k-trades', title='Best profit with at most K trades', topic='Dynamic programming', level='Hard',
    statement='The price of a share is known for N days. A trade is buying one share on one day and selling it on a later day. You may hold at most one share at a time and make at most K trades. Find the largest total profit (0 if no trade helps).',
    input='First line: N and K. Second line: N prices.', output='The largest total profit.',
    constraints='1 ≤ N ≤ 10^5; 1 ≤ K ≤ 100; 1 ≤ price ≤ 10^4.',
    samples=['6 2\n3 2 6 5 0 3', '5 1\n7 1 5 3 6', '4 2\n5 4 3 2'],
    hint='Keep two values per trade count j: the best money while holding a share (buy[j]) and while not holding (sell[j]). For each price: buy[j] = max(buy[j], sell[j − 1] − price) and sell[j] = max(sell[j], buy[j] + price). The answer is sell[K].',
    asked=[],
    solution='''import sys
t=list(map(int,sys.stdin.read().split())); n,k=t[0],t[1]; p=t[2:2+n]
NEG=-10**18; buy=[NEG]*(k+1); sell=[0]*(k+1)
for x in p:
    for j in range(1,k+1):
        buy[j]=max(buy[j],sell[j-1]-x)
        sell[j]=max(sell[j],buy[j]+x)
print(sell[k])''')

add(id='railway-platforms', title='Fewest railway platforms', topic='Sorting and searching', level='Medium',
    statement='N trains stop at a station on the same day; each has an arrival and a departure time (HH:MM). A train uses a platform from its arrival minute to its departure minute, both included, so a train arriving at the minute another leaves needs a different platform. Find the fewest platforms needed.',
    input='First line: N. Next N lines: arrival and departure times.', output='The fewest platforms.',
    constraints='1 ≤ N ≤ 10^5; times are from 00:00 to 23:59 and departure is not before arrival.',
    samples=['3\n09:00 09:10\n09:05 09:20\n09:15 09:30', '2\n10:00 10:30\n10:30 11:00', '4\n06:00 06:05\n07:00 07:10\n08:00 08:00\n09:00 09:01'],
    hint='Turn each train into two events: +1 at arrival and −1 just after departure. Sort the events (an arrival comes before a departure at the same minute) and track the running total; its maximum is the answer.',
    asked=[],
    solution='''import sys
t=sys.stdin.read().split(); n=int(t[0]); ev=[]
mins=lambda s: int(s[:2])*60+int(s[3:])
for i in range(n):
    a,d=mins(t[1+2*i]),mins(t[2+2*i])
    ev.append((a,0)); ev.append((d,1))
cur=best=0
for _,kind in sorted(ev):
    if kind==0: cur+=1; best=max(best,cur)
    else: cur-=1
print(best)''')

add(id='grid-paths-blocked', title='Paths through a blocked grid', topic='Dynamic programming', level='Hard',
    statement='An R × C grid has free cells (.) and blocked cells (#). Starting at the top-left cell, you move one step right, one step down or one step diagonally down-right, only onto free cells. Count the paths to the bottom-right cell, modulo 10^9 + 7 (0 if the start or end is blocked).',
    input='First line: R and C. Next R lines: the grid rows.', output='The number of paths modulo 10^9 + 7.',
    constraints='1 ≤ R, C ≤ 1000.',
    samples=['2 2\n..\n..', '3 3\n...\n.#.\n...', '3 4\n..#.\n....\n#...'],
    hint='ways[r][c] = ways[r − 1][c] + ways[r][c − 1] + ways[r − 1][c − 1] for a free cell and 0 for a blocked one, filled row by row from the top-left.',
    asked=[],
    solution='''import sys
t=sys.stdin.read().split(); R,C=int(t[0]),int(t[1]); g=t[2:2+R]; M=10**9+7
w=[[0]*(C+1) for _ in range(R+1)]
for r in range(1,R+1):
    for c in range(1,C+1):
        if g[r-1][c-1]=='#': continue
        if r==1 and c==1: w[r][c]=1
        else: w[r][c]=(w[r-1][c]+w[r][c-1]+w[r-1][c-1])%M
print(w[R][C])''')

add(id='weighted-jobs', title='Most profitable set of jobs', topic='Dynamic programming', level='Hard',
    statement='N jobs each have a start time, an end time and a profit. Choose jobs that do not overlap (a job ending at time t allows another to start at t) to make the total profit as large as possible.',
    input='First line: N. Next N lines: start, end and profit.', output='The largest total profit.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ start < end ≤ 10^9; 1 ≤ profit ≤ 10^4.',
    samples=['4\n1 3 50\n2 5 20\n3 6 70\n5 7 30', '3\n1 2 10\n1 2 20\n2 3 5', '3\n0 10 100\n1 2 30\n2 3 30'],
    hint='Sort jobs by end time. best[i] = max(best[i − 1], profit[i] + best[j]) where j is the last job ending at or before job i starts; find j by binary search on the end times.',
    asked=[],
    solution='''import sys, bisect
t=list(map(int,sys.stdin.read().split())); n=t[0]
jobs=sorted((t[2+3*i],t[1+3*i],t[3+3*i]) for i in range(n))
ends=[e for e,_,_ in jobs]; best=[0]*(n+1)
for i,(e,s,p) in enumerate(jobs):
    j=bisect.bisect_right(ends,s,0,i)
    best[i+1]=max(best[i],p+best[j])
print(best[n])''')

# ---------------- TCS NQT coding questions reported from 2024 and 2026 drives ----------------
# From the dated entries in the public Arjunpolen/TCS-NQT-PYQ-QUESTIONS collection, rewritten in our
# own words with our own examples (where a reported example was inconsistent, the rule is fixed clearly).
TCS24 = lambda when: ('tcs-nqt', when, S['tcs_gh'])
add(id='average-sales', title='Average sales value', topic='Maths', level='Easy',
    statement='A shop has N items. Each item has a name, a price per unit and a quantity sold. Print the average sales value per item, that is (sum of price × quantity) ÷ N, with exactly two decimal places.',
    input='First line: N. Next N lines: name, price and quantity.', output='The average, with two decimal places.',
    constraints='1 ≤ N ≤ 1000; 0 ≤ price ≤ 10^4; 0 ≤ quantity ≤ 10^4.',
    samples=['3\napple 1.0 5\norange 10.0 5\nkiwi 10.0 2', '2\npen 12.5 4\nbook 40 1'],
    hint='Add price × quantity for every item, divide by N using floating-point division, and print with two decimals.',
    asked=[TCS24('26 Apr 2024')],
    solution='''import sys
t=sys.stdin.read().split(); n=int(t[0]); tot=0.0
for i in range(n): tot+=float(t[2+3*i])*float(t[3+3*i])
print(f"{tot/n:.2f}")''')

add(id='interleaved-series', title='Nth term of two mixed series', topic='Maths', level='Easy',
    statement='Two series are mixed term by term: the natural numbers 1, 2, 3, … and the squares 1, 4, 9, …, giving 1, 1, 2, 4, 3, 9, 4, 16, … Print the Nth term of the mixed series.',
    input='One line: N.', output='The Nth term.',
    constraints='1 ≤ N ≤ 10^9.',
    samples=['7', '8', '1'],
    hint='Odd positions hold the natural numbers and even positions the squares: for odd N the term is (N + 1) / 2, for even N it is (N / 2)².',
    asked=[TCS24('26 Apr 2024')],
    solution='''n=int(input()); print((n+1)//2 if n%2 else (n//2)**2)''')

add(id='bubble-sort', title='Sort with bubble sort', topic='Sorting and searching', level='Easy',
    statement='Sort N integers in ascending order using bubble sort (compare neighbours and swap them when they are out of order), and print the sorted list. Also print how many swaps were made.',
    input='First line: N. Second line: N integers.', output='First line: the sorted numbers. Second line: the number of swaps.',
    constraints='1 ≤ N ≤ 1000.',
    samples=['5\n64 25 12 22 11', '4\n1 2 3 4'],
    hint='Repeat passes over the list, swapping neighbours that are out of order and counting the swaps; stop when a pass makes no swap.',
    asked=[TCS24('3 May 2024')],
    solution='''n=int(input()); a=list(map(int,input().split())); sw=0
for i in range(n-1):
    done=True
    for j in range(n-1-i):
        if a[j]>a[j+1]: a[j],a[j+1]=a[j+1],a[j]; sw+=1; done=False
    if done: break
print(*a); print(sw)''')

add(id='prime-check', title='Is the number prime?', topic='Maths', level='Easy',
    statement='Print YES if N is a prime number and NO otherwise (1 is not prime).',
    input='One line: N.', output='YES or NO.',
    constraints='1 ≤ N ≤ 10^12.',
    samples=['17', '1', '91'],
    hint='Try dividing by every number from 2 up to √N; if none divides N (and N > 1), it is prime.',
    asked=[TCS24('8 May 2024')],
    solution='''n=int(input()); ok=n>1; d=2
while ok and d*d<=n:
    if n%d==0: ok=False
    d+=1
print('YES' if ok else 'NO')''')

add(id='remove-duplicates', title='Remove duplicates, keep the order', topic='Arrays', level='Easy',
    statement='Print the elements of the array without duplicates, keeping each value where it first appeared.',
    input='First line: N. Second line: N integers.', output='The unique values in order of first appearance.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['7\n1 3 2 1 4 3 5', '4\n9 9 9 9'],
    hint='Keep a set of values already printed; print a value only the first time you meet it.',
    asked=[TCS24('9 May 2024')],
    solution='''n=int(input()); seen=set(); out=[]
for x in input().split():
    if x not in seen: seen.add(x); out.append(x)
print(*out)''')

add(id='fibonacci-nth-sum', title='Nth Fibonacci number and the sum so far', topic='Maths', level='Easy',
    statement='With F(1) = F(2) = 1 and F(n) = F(n − 1) + F(n − 2), print F(N) and the sum F(1) + F(2) + … + F(N), separated by a space.',
    input='One line: N.', output='F(N) and the sum of the first N terms.',
    constraints='1 ≤ N ≤ 90.',
    samples=['7', '10', '1'],
    hint='Walk through the series with two variables, adding each term to a running total.',
    asked=[TCS24('29 Apr and 14 May 2024')],
    solution='''n=int(input()); a,b=1,1; s=0
for i in range(n):
    s+=a; last=a; a,b=b,a+b
print(last, s)''')

add(id='number-triangle', title='Number triangle pattern', topic='Maths', level='Easy',
    statement='Print N rows: row i holds the numbers 1 to i separated by spaces.',
    input='One line: N.', output='The N rows of the triangle.',
    constraints='1 ≤ N ≤ 50.',
    samples=['4', '1'],
    hint='An outer loop over the rows and an inner loop printing 1 to the row number.',
    asked=[TCS24('14 May 2024')],
    solution='''n=int(input())
for i in range(1,n+1): print(*range(1,i+1))''')

add(id='closest-multiple', title='Closest multiple of Y', topic='Maths', level='Easy',
    statement='Print the multiple of Y that is closest to X. If two multiples are equally close, print the larger one.',
    input='First line: X. Second line: Y.', output='The closest multiple of Y.',
    constraints='−10^5 < X < 10^5; 1 ≤ Y ≤ 10^5.',
    samples=['15\n4', '14\n4', '-7\n5'],
    hint='The candidates are the multiple just below X, ⌊X/Y⌋ × Y, and the next one up; compare their distances from X (use floor division that rounds down for negative X).',
    asked=[TCS24('8 May 2024')],
    solution='''x=int(input()); y=int(input()); lo=(x//y)*y; hi=lo+y
print(hi if hi-x<=x-lo else lo)''')

add(id='password-encrypt', title='Check a password, then encrypt it', topic='Strings', level='Medium',
    statement='A password is valid if it has at least 8 characters, a digit, an uppercase letter, a lowercase letter and a special character (anything that is not a letter or digit). If it is not valid, print Error!. Otherwise shift every letter and digit forward by N places, wrapping around (Z → A, z → a, 9 → 0), leave other characters as they are, and print the result.',
    input='First line: the password. Second line: N.', output='The encrypted password, or Error!',
    constraints='1 ≤ length ≤ 100; 1 ≤ N ≤ 25; no spaces.',
    samples=['T@nuJ@in13\n2', 'password1\n3', 'Ab#12345\n25'],
    hint='Check each rule with a flag while scanning the string. To shift a letter, work with its position in the alphabet modulo 26; for a digit, modulo 10.',
    asked=[TCS24('8 May 2024')],
    solution='''s=input().strip(); n=int(input())
ok=len(s)>=8 and any(c.isdigit() for c in s) and any(c.isupper() for c in s) and any(c.islower() for c in s) and any(not c.isalnum() for c in s)
if not ok: print('Error!')
else:
    out=''
    for c in s:
        if c.isupper(): out+=chr((ord(c)-65+n)%26+65)
        elif c.islower(): out+=chr((ord(c)-97+n)%26+97)
        elif c.isdigit(): out+=chr((ord(c)-48+n)%10+48)
        else: out+=c
    print(out)''')

add(id='distinct-subarray-or', title='Distinct OR values of subarrays', topic='Bits', level='Hard',
    statement='For every contiguous subarray, take the bitwise OR of its elements. How many different values do you get?',
    input='First line: N. Second line: N integers.', output='The number of distinct OR values.',
    constraints='1 ≤ N ≤ 10^5; 0 ≤ values ≤ 10^9.',
    samples=['4\n1 2 3 2', '3\n1 2 4', '3\n0 0 0'],
    hint='Keep the set of OR values of subarrays that end at the current element. Extending them by the next element can only add bits, so the set never has more than about 30 values; add each set to a global set.',
    asked=[TCS24('29 Apr 2024')],
    solution='''n=int(input()); a=list(map(int,input().split())); cur=set(); allv=set()
for x in a:
    cur={x|v for v in cur}|{x}; allv|=cur
print(len(allv))''')

add(id='sort-012', title='Sort 0s, 1s and 2s in one pass', topic='Sorting and searching', level='Medium',
    statement='The array holds only 0s, 1s and 2s. Sort it in a single pass without a sorting function (all 0s, then 1s, then 2s) and print it.',
    input='First line: N. Second line: N values (0, 1 or 2).', output='The sorted array.',
    constraints='1 ≤ N ≤ 10^5.',
    samples=['6\n0 1 2 1 0 2', '5\n2 2 1 0 0'],
    hint='Keep three pointers: low (next place for a 0), mid (current) and high (next place for a 2). Swap a 0 to low, skip a 1, swap a 2 to high (without moving mid).',
    asked=[TCS24('2026')],
    solution='''n=int(input()); a=list(map(int,input().split())); lo=mid=0; hi=n-1
while mid<=hi:
    if a[mid]==0: a[lo],a[mid]=a[mid],a[lo]; lo+=1; mid+=1
    elif a[mid]==1: mid+=1
    else: a[mid],a[hi]=a[hi],a[mid]; hi-=1
print(*a)''')

def run(sol, text):
    out = io.StringIO()
    old = sys.stdin
    sys.stdin = io.StringIO(text + '\n')
    try:
        with contextlib.redirect_stdout(out):
            exec(sol, {'__name__': '__main__'})
    finally:
        sys.stdin = old
    return out.getvalue().rstrip()


# Our YouTube walkthroughs (video id), shown on the problem page.
VIDEOS = {'pick-cards-ends': 'bHIkSaOrsgs', 'loose-stones': 'hBzvEmfZRuY', 'hallway-tiling': 'UtI_8i9ZP-U', 'clothes-on-rope': 'NNHAOZhsujc', 'bike-gears': '4ZGPOk-y60k'}
# The SP / DSE round of 6 Dec 2026: one video solves all ten problems.
for _p in ['street-blocks', 'choir-rows', 'two-photos-frame', 'least-change', 'street-lamps', 'half-fare-pass', 'arcade-credits', 'canoe-balance', 'keyframes', 'bead-pieces']: VIDEOS[_p] = 'AKmdqG7wI1A'

ids = set()
problems = []
for p in P:
    assert p['id'] not in ids, p['id']
    ids.add(p['id'])
    samples = [{'in': s, 'out': run(p['solution'], s)} for s in p['samples']]
    asked = []
    for c, when, src in p['asked']:
        hit = next((a for a in asked if a['company'] == c), None)
        if hit:
            hit['sources'].append(src)
            continue
        a = {'company': c, 'sources': [src]}
        if when:
            a['when'] = when
        asked.append(a)
    problems.append({**{k: p[k] for k in ['id', 'title', 'topic', 'level', 'statement', 'input', 'output', 'constraints', 'hint']},
                     **({'video': VIDEOS[p['id']]} if p['id'] in VIDEOS else {}),
                     'samples': samples, 'asked': asked, 'solution': p['solution']})

if '--check' in sys.argv:
    print(f'{len(problems)} problems built (not written)')
    sys.exit(0)

root = os.path.join(os.path.dirname(__file__), '..')
with open(os.path.join(root, 'content/placements/coding.mjs'), 'w') as f:
    f.write('// Generated by scripts/coding-src.py (edit that file, then run: python3 scripts/coding-src.py).\n')
    f.write('// Sample outputs come from running each Python reference solution. "asked" tags are candidate-reported\n')
    f.write('// (memory-based) from public prep sites; `sources` and `solution` stay out of the published data.\n')
    f.write('export const PROBLEMS = ' + json.dumps(problems, ensure_ascii=False, indent=1) + ';\n')
print(f'{len(problems)} problems written')
