#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> base(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        base[i] = x - min(i, n - 1 - i);   // the base element i suggests
    }
    // Sort so equal bases sit together.
    sort(base.begin(), base.end());

    // The longest block of equal values is the most common base.
    int best = 1, run = 1;
    for (int i = 1; i < n; i++) {
        run = (base[i] == base[i - 1]) ? run + 1 : 1;
        best = max(best, run);
    }
    cout << n - best << "\n";
    return 0;
}
