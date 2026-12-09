#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, g;
    scanf("%d %d", &n, &g);
    vector<long long> p(n);
    for (auto &v : p) scanf("%lld", &v);
    sort(p.begin(), p.end());

    // The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
    vector<long long> b(n);
    for (int i = 0; i < n; i++) b[i] = p[i] - (long long)i * g;
    sort(b.begin(), b.end());

    // The sum of distances to x is smallest at the median.
    long long x = b[n / 2], cost = 0;
    for (int i = 0; i < n; i++) cost += llabs(b[i] - x);
    printf("%lld\n", cost);
    return 0;
}
