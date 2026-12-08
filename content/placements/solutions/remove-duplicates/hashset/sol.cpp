#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    unordered_set<long long> seen;
    vector<long long> out;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (seen.insert(x).second) out.push_back(x);   // insert succeeds only the first time
    }
    for (size_t i = 0; i < out.size(); i++) cout << out[i] << (i + 1 < out.size() ? ' ' : '\n');
    return 0;
}
