#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> liters(n);
    for (auto &l : liters) cin >> l;
    long long s, a, b;
    cin >> s >> a >> b;

    long long total = 0;
    for (long long l : liters) {
        long long q = l / s;                               // full buckets that fit inside l
        long long best = l * a;                            // only single litres
        best = min(best, q * b + (l - q * s) * a);         // q buckets + the rest in litres
        best = min(best, (q + 1) * b);                     // one extra bucket covers the rest
        total += best;
    }
    cout << total << "\n";
    return 0;
}
