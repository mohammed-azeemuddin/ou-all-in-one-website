#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    int best = 1, cur = 1;                   // cur = length of the decreasing run ending here
    for (int i = 1; i < n; i++) {
        if (a[i] < a[i - 1]) cur++;          // the run continues
        else cur = 1;                        // broken: a new run starts here
        best = max(best, cur);
    }
    cout << best << "\n";
    return 0;
}
