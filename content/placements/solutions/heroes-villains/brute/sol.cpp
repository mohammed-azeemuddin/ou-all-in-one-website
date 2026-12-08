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

    // Try removing 0, 1, 2, ... villains; removing all n always works.
    int s = 0;
    while (!win(s)) s++;
    cout << s << "\n";
    return 0;
}
