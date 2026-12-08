#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> saplings(n), pots(m);
    for (auto &x : saplings) cin >> x;
    for (auto &x : pots) cin >> x;
    sort(saplings.begin(), saplings.end());

    vector<bool> used(m, false);
    int count = 0;
    for (long long r : saplings) {                 // narrowest sapling first
        int pick = -1;
        for (int j = 0; j < m; j++)                // look at every pot for the narrowest one that fits
            if (!used[j] && r <= pots[j] && pots[j] <= 2 * r)
                if (pick == -1 || pots[j] < pots[pick]) pick = j;
        if (pick != -1) {
            used[pick] = true;
            count++;
        }
    }
    cout << count << "\n";
    return 0;
}
