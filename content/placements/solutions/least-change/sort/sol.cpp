#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long c;
    cin >> n >> c;
    vector<int> rem;
    long long total = 0;
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        if (p % 5 != 0) { rem.push_back(p % 5); total += p % 5; }
    }
    // Each stall paid with notes only adds 5 coins to what we can spend (5 - r back, r not spent).
    long long shortBy = total - c;                       // coins missing if every stall is paid exactly
    long long k = max(0LL, (shortBy + 4) / 5);           // stalls that must be paid with notes only
    // Give that job to the largest remainders: they return the fewest coins (5 - r).
    sort(rem.rbegin(), rem.rend());
    long long change = 0;
    for (long long i = 0; i < k; i++) change += 5 - rem[i];
    cout << change << endl;
    return 0;
}
