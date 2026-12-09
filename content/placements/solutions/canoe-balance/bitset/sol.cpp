#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    map<int, vector<int>> families;
    int total = 0;
    for (int i = 0; i < n; i++) {
        int f, w;
        cin >> f >> w;
        families[f].push_back(w);
        total += w;
    }
    bitset<20001> reach;                       // bit f is 1 if the front can weigh exactly f
    reach[0] = 1;
    for (auto& fam : families) {
        bitset<20001> next = reach;            // nobody from this family in front
        for (int w : fam.second) next |= reach << w;   // one member: every weight moves up by w
        reach = next;
    }
    int best = total;
    for (int f = 0; f <= total; f++)
        if (reach[f]) best = min(best, abs(total - 2 * f));
    cout << best << "\n";
    return 0;
}
