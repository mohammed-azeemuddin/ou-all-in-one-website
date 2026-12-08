#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    int end = n - 1;            // everything after end is already finished
    for (int i = n - 1; i >= 0; i--) {
        if (a[i] == 0) {
            // Carry this zero right, one swap at a time, until it reaches end.
            for (int k = i; k < end; k++) swap(a[k], a[k + 1]);
            end--;
        }
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
