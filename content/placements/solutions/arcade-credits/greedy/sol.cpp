#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> skill(n), credit(n);
    for (auto& x : skill) cin >> x;
    for (auto& x : credit) cin >> x;
    vector<pair<long long, long long>> players(n);
    for (int i = 0; i < n; i++) players[i] = {skill[i], credit[i]};
    sort(players.begin(), players.end());      // weakest first

    long long used = 0;   // credits that are really spent from what players already own
    long long wins = 0;   // wins handed out so far
    for (int i = 0; i < n; i++) {
        long long c = players[i].second, lossUse, spare;
        if (i < n - 1) {
            lossUse = min(c, 1LL);             // loses exactly one match: 1 credit
            spare = max(c - 1, 0LL);           // credits left for winning matches
        } else {
            lossUse = 0;                       // the strongest never loses
            spare = c;
        }
        // the i weaker players give only i - 1 wins among themselves, so i - wins are still open
        long long w = min(spare, i - wins);
        wins += w;
        used += lossUse + w;
    }
    cout << 2LL * (n - 1) - used << "\n";      // every match uses 2 credits in total
    return 0;
}
