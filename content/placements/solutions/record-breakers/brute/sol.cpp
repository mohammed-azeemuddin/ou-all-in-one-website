#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    int count = 0;
    for (int i = 0; i < n; i++) {
        // A record must beat every value before it (the first value always counts).
        bool record = true;
        for (int j = 0; j < i; j++)
            if (a[j] >= a[i]) { record = false; break; }
        if (record) count++;
    }
    cout << count << "\n";
    return 0;
}
