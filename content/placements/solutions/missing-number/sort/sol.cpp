#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n - 1);
    for (auto &x : a) cin >> x;
    sort(a.begin(), a.end());

    // In a full sorted list, index i holds i + 1. The first index that does not is the gap.
    int missing = n;            // if no gap is found, N itself is missing
    for (int i = 0; i < n - 1; i++) {
        if (a[i] != i + 1) {
            missing = i + 1;
            break;
        }
    }
    cout << missing << "\n";
    return 0;
}
