#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long k;
    cin >> k;
    unordered_map<long long, long long> seen;   // prefix sum -> how many times it has appeared
    seen[0] = 1;                                // the empty prefix
    long long s = 0, count = 0;
    for (long long x : a) {
        s += x;
        auto it = seen.find(s - k);             // earlier prefixes that leave exactly K
        if (it != seen.end()) count += it->second;
        seen[s]++;
    }
    cout << count << "\n";
    return 0;
}
