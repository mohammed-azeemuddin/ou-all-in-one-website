#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> base(n);
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        // The base element i suggests: its value minus its distance to the nearer end.
        base[i] = x - min(i, n - 1 - i);
    }

    int best = 0;
    for (int i = 0; i < n; i++) {
        // Count the elements that already fit a mountain with this base.
        int count = 0;
        for (int j = 0; j < n; j++)
            if (base[j] == base[i]) count++;
        best = max(best, count);
    }
    cout << n - best << "\n";
    return 0;
}
