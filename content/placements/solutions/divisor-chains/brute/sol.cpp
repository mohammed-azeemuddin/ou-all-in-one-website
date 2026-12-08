#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007;
int n, k;

// number of ways to finish an array whose last element is v and has `length` elements
long long countWays(int v, int length) {
    if (length == k) return 1;
    long long total = 0;
    for (int m = v; m <= n; m += v)          // the next element must be a multiple of v
        total = (total + countWays(m, length + 1)) % MOD;
    return total;
}

int main() {
    cin >> n >> k;
    long long answer = 0;
    for (int v = 1; v <= n; v++) answer = (answer + countWays(v, 1)) % MOD;
    cout << answer << "\n";
    return 0;
}
