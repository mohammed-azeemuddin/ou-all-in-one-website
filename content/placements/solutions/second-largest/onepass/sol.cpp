#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // LLONG_MIN means "not found yet": every input fits in 32 bits, so it can never be a real value.
    long long first = LLONG_MIN, second = LLONG_MIN;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x > first) {
            second = first;     // the old largest drops to second place
            first = x;
        } else if (x < first && x > second) {
            second = x;         // equal to first is skipped: we want distinct values
        }
    }
    if (second == LLONG_MIN) cout << -1 << "\n";
    else cout << second << "\n";
    return 0;
}
