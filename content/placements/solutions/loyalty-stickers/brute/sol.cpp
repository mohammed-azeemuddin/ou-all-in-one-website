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

    // Try every group of helpable customers. chosen works like a binary counter:
    // 0 0 0, 0 0 1, 0 1 0, ... until every group has been tried.
    int m = need.size();
    vector<int> chosen(m, 0);
    int most = 0;
    while (true) {
        long long cost = 0;
        int size = 0;
        for (int i = 0; i < m; i++)
            if (chosen[i]) { cost += need[i]; size++; }
        if (cost <= B) most = max(most, size);
        int i = m - 1;
        while (i >= 0 && chosen[i] == 1) chosen[i--] = 0;
        if (i < 0) break;                                // tried every group
        chosen[i] = 1;
    }
    cout << count + most << "\n";
    return 0;
}
