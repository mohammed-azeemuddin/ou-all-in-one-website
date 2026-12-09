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

    // Try every start x between the smallest and largest b.
    long long lo = *min_element(b.begin(), b.end());
    long long hi = *max_element(b.begin(), b.end());
    long long best = LLONG_MAX;
    for (long long x = lo; x <= hi; x++) {
        long long cost = 0;
        for (int i = 0; i < n; i++) cost += llabs(b[i] - x);
        best = min(best, cost);
    }
    printf("%lld\n", best);
    return 0;
}
