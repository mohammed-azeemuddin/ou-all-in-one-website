#include <bits/stdc++.h>
using namespace std;

int n, m;
long long H;
vector<long long> v;

// Remove the first s villains, then play out the fight.
bool win(int s) {
    int heroes = m, i = s;
    long long h = H;
    while (i < n) {
        if (heroes == 0) return false;
        if (h > v[i]) { h -= v[i]; i++; }              // villain falls
        else if (h == v[i]) { heroes--; h = H; i++; }  // both are out
        else { heroes--; h = H; }                      // hero is out, villain stays
    }
    return true;
}

int main() {
    cin >> n >> m >> H;
    v.resize(n);
    for (auto &x : v) cin >> x;

    // Removing more never hurts, so binary-search the first s that wins.
    int lo = 0, hi = n;                 // win(n) is always true
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (win(mid)) hi = mid;         // mid works: the answer is mid or smaller
        else lo = mid + 1;              // mid fails: the answer is bigger
    }
    cout << lo << "\n";
    return 0;
}
