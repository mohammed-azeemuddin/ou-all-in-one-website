#include <bits/stdc++.h>
using namespace std;

int main() {
    long long r, u;
    int n;
    cin >> r >> u >> n;
    vector<long long> food(n);
    for (auto &x : food) cin >> x;
    long long need = r * u, total = 0;
    int answer = 0;                          // stays 0 if all houses are not enough
    for (int i = 0; i < n; i++) {
        total += food[i];                    // running total of houses 1..i+1
        if (total >= need) { answer = i + 1; break; }
    }
    cout << answer << "\n";
    return 0;
}
