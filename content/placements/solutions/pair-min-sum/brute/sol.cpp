#include <bits/stdc++.h>
using namespace std;

int n;
vector<long long> a;
vector<bool> used;

// best sum of minimums for the numbers that have no partner yet
long long best() {
    int i = 0;
    while (i < n && used[i]) i++;
    if (i == n) return 0;                    // everyone is paired
    used[i] = true;
    long long result = LLONG_MIN;
    for (int j = i + 1; j < n; j++) {        // try every free partner for number i
        if (used[j]) continue;
        used[j] = true;
        result = max(result, min(a[i], a[j]) + best());
        used[j] = false;
    }
    used[i] = false;
    return result;
}

int main() {
    cin >> n;
    a.resize(n);
    used.assign(n, false);
    for (auto &x : a) cin >> x;
    cout << best() << "\n";
    return 0;
}
