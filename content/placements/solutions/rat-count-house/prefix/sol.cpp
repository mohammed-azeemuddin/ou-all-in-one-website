#include <bits/stdc++.h>
using namespace std;

int main() {
    long long r, u;
    int n;
    cin >> r >> u >> n;
    vector<long long> food(n);
    for (auto &x : food) cin >> x;
    long long need = r * u;
    int answer = 0;
    for (int k = 1; k <= n; k++) {           // try the first k houses
        long long total = 0;
        for (int i = 0; i < k; i++) total += food[i];   // add them up from scratch
        if (total >= need) { answer = k; break; }
    }
    cout << answer << "\n";
    return 0;
}
