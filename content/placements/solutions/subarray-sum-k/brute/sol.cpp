#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long k;
    cin >> k;
    long long count = 0;
    for (int i = 0; i < n; i++) {            // start of the subarray
        long long s = 0;
        for (int j = i; j < n; j++) {        // extend the end one element at a time
            s += a[j];
            if (s == k) count++;
        }
    }
    cout << count << "\n";
    return 0;
}
