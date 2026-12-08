#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> cur, next;                // ORs of the subarrays that end at the current element
    unordered_set<int> values;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        next.clear();
        next.push_back(x);                // the subarray holding x alone
        for (int v : cur) {               // extend every subarray ending one step earlier
            int w = v | x;
            if (find(next.begin(), next.end(), w) == next.end()) next.push_back(w);
        }
        swap(cur, next);
        for (int v : cur) values.insert(v);
    }
    cout << values.size() << "\n";
    return 0;
}
