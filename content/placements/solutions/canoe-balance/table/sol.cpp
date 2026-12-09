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
    vector<char> reach(total + 1, 0);          // reach[f] = can the front weigh exactly f so far?
    reach[0] = 1;
    for (auto& fam : families) {
        vector<char> next = reach;             // nobody from this family in front
        for (int w : fam.second)               // or exactly one member
            for (int f = 0; f + w <= total; f++)
                if (reach[f]) next[f + w] = 1;
        reach = next;
    }
    int best = total;
    for (int f = 0; f <= total; f++)
        if (reach[f]) best = min(best, abs(total - 2 * f));
    cout << best << "\n";
    return 0;
}
