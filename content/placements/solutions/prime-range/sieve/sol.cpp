#include <bits/stdc++.h>
using namespace std;

int main() {
    int L, R;
    cin >> L >> R;
    // Sieve of Eratosthenes up to R: isPrime[x] stays true only for primes.
    vector<bool> isPrime(R + 1, true);
    isPrime[0] = false;
    if (R >= 1) isPrime[1] = false;
    for (long long p = 2; p * p <= R; p++)
        if (isPrime[p])
            for (long long m = p * p; m <= R; m += p)   // cross out the multiples of p
                isPrime[m] = false;
    string out;
    for (int x = L; x <= R; x++)
        if (isPrime[x]) out += (out.empty() ? "" : " ") + to_string(x);
    cout << (out.empty() ? "-1" : out) << "\n";
    return 0;
}
