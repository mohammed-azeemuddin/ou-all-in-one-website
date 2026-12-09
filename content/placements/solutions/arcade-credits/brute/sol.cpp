#include <bits/stdc++.h>
using namespace std;

// cr = credits of the players still in, weakest first
long long cheapest(const vector<long long>& cr) {
    int m = cr.size();
    if (m == 1) return 0;
    long long best = LLONG_MAX;
    for (int i = 0; i < m; i++) {                  // try every pair (i, j), i weaker than j
        for (int j = i + 1; j < m; j++) {
            long long extra = (cr[i] == 0) + (cr[j] == 0);   // a player with 0 credits buys 1
            vector<long long> nxt = cr;
            nxt[i] = max(cr[i] - 1, 0LL);          // both players spend 1 credit
            nxt[j] = max(cr[j] - 1, 0LL);
            nxt.erase(nxt.begin() + i);            // the weaker player leaves
            best = min(best, extra + cheapest(nxt));
        }
    }
    return best;
}

int main() {
    int n;
    cin >> n;
    vector<long long> skill(n), credit(n);
    for (auto& x : skill) cin >> x;
    for (auto& x : credit) cin >> x;
    vector<pair<long long, long long>> players(n);
    for (int i = 0; i < n; i++) players[i] = {skill[i], credit[i]};
    sort(players.begin(), players.end());          // weakest first
    vector<long long> cr(n);
    for (int i = 0; i < n; i++) cr[i] = players[i].second;
    cout << cheapest(cr) << "\n";
    return 0;
}
