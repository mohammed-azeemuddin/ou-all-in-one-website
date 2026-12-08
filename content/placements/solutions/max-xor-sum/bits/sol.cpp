#include <bits/stdc++.h>
using namespace std;

const int B = 30;   // every value is at most 10^9 < 2^30
long long n;
long long ones[B];  // ones[b] = how many A values have a 1 in bit b

long long xorSum(long long x) {
    // Bit b of x decides which values give a 1 in that bit of the XOR.
    long long total = 0;
    for (int b = 0; b < B; b++) {
        long long count = ((x >> b) & 1) ? n - ones[b] : ones[b];
        total += count << b;
    }
    return total;
}

int main() {
    long long k;
    cin >> n >> k;
    for (int i = 0; i < n; i++) {
        long long v;
        cin >> v;
        for (int b = 0; b < B; b++) ones[b] += (v >> b) & 1;
    }

    // Best choice with no limit: set a bit when most values have a 0 there.
    long long unlimited = 0;
    for (int b = 0; b < B; b++)
        if (n - ones[b] > ones[b]) unlimited |= 1LL << b;

    // Candidates: K itself, or K's higher bits, a 0 where K has a 1, and the unlimited choice below.
    long long best = xorSum(k);
    for (int i = 0; i < B; i++) {
        if ((k >> i) & 1) {
            long long x = ((k >> (i + 1)) << (i + 1)) | (unlimited & ((1LL << i) - 1));
            best = max(best, xorSum(x));
        }
    }
    cout << best << "\n";
    return 0;
}
