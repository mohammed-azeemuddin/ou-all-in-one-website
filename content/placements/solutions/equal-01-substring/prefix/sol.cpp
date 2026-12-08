#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    // first[t + n] = the first index where the running total was t (totals go from -n to n)
    vector<int> first(2 * n + 1, INT_MIN);
    first[n] = -1;                          // total 0 before the string starts
    int total = 0, best = 0;
    for (int i = 0; i < n; i++) {
        total += (s[i] == '1') ? 1 : -1;
        if (first[total + n] != INT_MIN)
            best = max(best, i - first[total + n]);   // the part after that index is balanced
        else
            first[total + n] = i;
    }
    cout << best << "\n";
    return 0;
}
