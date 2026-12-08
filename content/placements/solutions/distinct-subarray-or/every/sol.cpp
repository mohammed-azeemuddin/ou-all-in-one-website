#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    for (int &x : a) cin >> x;
    unordered_set<int> values;
    for (int i = 0; i < n; i++) {         // start of the subarray
        int cur = 0;
        for (int j = i; j < n; j++) {     // grow the end one step at a time
            cur |= a[j];
            values.insert(cur);
        }
    }
    cout << values.size() << "\n";
    return 0;
}
