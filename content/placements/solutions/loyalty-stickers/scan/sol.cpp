#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> s(n), e(n);
    for (int i = 0; i < n; i++) cin >> s[i] >> e[i];
    long long R, B;
    cin >> R >> B;

    int count = 0;
    vector<long long> need;     // bonus stickers each helpable customer still needs
    for (int i = 0; i < n; i++) {
        if (s[i] >= R) count++;                          // already has enough
        else if (R - s[i] <= e[i]) need.push_back(R - s[i]);   // can be helped within the personal limit
    }

    int m = need.size();
    vector<bool> used(m, false);
    while (true) {
        int pick = -1;
        for (int i = 0; i < m; i++)                      // scan everyone for the cheapest customer not helped yet
            if (!used[i] && (pick == -1 || need[i] < need[pick])) pick = i;
        if (pick == -1 || need[pick] > B) break;         // nobody left, or even the cheapest is too expensive
        used[pick] = true;
        B -= need[pick];
        count++;
    }
    cout << count << "\n";
    return 0;
}
