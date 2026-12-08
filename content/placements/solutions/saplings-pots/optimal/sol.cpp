#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    cin >> n >> m;
    vector<long long> saplings(n), pots(m);
    for (auto &x : saplings) cin >> x;
    for (auto &x : pots) cin >> x;
    sort(saplings.begin(), saplings.end());
    sort(pots.begin(), pots.end());

    int j = 0;          // next unused pot
    int count = 0;
    for (long long r : saplings) {                 // narrowest sapling first
        while (j < m && pots[j] < r) j++;          // too narrow for this and every later sapling
        if (j < m && pots[j] <= 2 * r) {           // the narrowest pot that is wide enough fits
            count++;
            j++;
        }
    }
    cout << count << "\n";
    return 0;
}
