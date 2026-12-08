#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long L;
    cin >> n >> L;
    vector<long long> width(n);
    for (auto &w : width) cin >> w;
    sort(width.begin(), width.end());      // narrowest first

    long long used = 1;                    // the first clip
    int count = 0;
    for (long long w : width) {
        if (used + w + 1 > L) break;       // this cloth and its right clip
        used += w + 1;
        count++;
    }
    cout << count << "\n";
    return 0;
}
