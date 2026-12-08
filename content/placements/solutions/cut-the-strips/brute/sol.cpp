#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, k, L;
    cin >> n >> k >> L;
    vector<long long> exact;         // m pieces for m - 1 cuts if finished
    long long pool = 0;              // cuts that give exactly one piece each
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % L == 0) exact.push_back(x / L);
        else pool += x / L;
    }
    int e = exact.size();

    // Try every choice of which exact strips to finish, counting in binary: 0 0 0, 0 0 1, 0 1 0, ...
    vector<int> chosen(e, 0);
    long long best = 0;
    while (true) {
        long long cost = 0, total = 0, extra = pool;
        for (int i = 0; i < e; i++) {
            if (chosen[i]) { cost += exact[i] - 1; total += exact[i]; }
            else extra += exact[i] - 1;
        }
        if (cost <= k) best = max(best, total + min(k - cost, extra));
        int i = e - 1;
        while (i >= 0 && chosen[i] == 1) chosen[i--] = 0;
        if (i < 0) break;            // tried every choice
        chosen[i] = 1;
    }
    cout << best << "\n";
    return 0;
}
