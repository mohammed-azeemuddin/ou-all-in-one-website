#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n - 1);       // the N - 1 numbers that remain
    for (auto &x : a) cin >> x;

    // Try 1, 2, 3, ... and scan the list for each one.
    for (int x = 1; x <= n; x++) {
        bool found = false;
        for (int v : a)
            if (v == x) { found = true; break; }
        if (!found) {
            cout << x << "\n";
            break;
        }
    }
    return 0;
}
