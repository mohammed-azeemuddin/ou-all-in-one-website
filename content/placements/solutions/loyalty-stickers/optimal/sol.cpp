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

    sort(need.begin(), need.end());                      // cheapest customers first
    for (long long x : need) {
        if (x > B) break;
        B -= x;
        count++;
    }
    cout << count << "\n";
    return 0;
}
