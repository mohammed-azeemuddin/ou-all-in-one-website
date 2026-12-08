#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long e;                      // points can grow past 2^31
    cin >> n >> e;
    vector<pair<long long, long long>> monsters(n);   // (power, bonus)
    for (auto& m : monsters) cin >> m.first;
    for (auto& m : monsters) cin >> m.second;

    sort(monsters.begin(), monsters.end());           // weakest first
    int count = 0;
    for (auto& [p, b] : monsters) {
        if (e < p) break;             // every monster after this is at least as strong
        e += b;
        count++;
    }
    cout << count << "\n";
    return 0;
}
