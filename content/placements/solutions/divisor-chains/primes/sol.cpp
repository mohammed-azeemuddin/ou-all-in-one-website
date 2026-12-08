#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    const long long MOD = 1000000007;
    const int MAXE = 17;                         // 2^17 > 10^5, so no exponent is bigger

    // Pascal's triangle mod MOD, big enough for C(e + k - 1, e).
    int rows = MAXE + k;
    vector<vector<long long>> C(rows + 1, vector<long long>(MAXE + 1, 0));
    for (int a = 0; a <= rows; a++) {
        C[a][0] = 1;
        for (int b = 1; b <= min(a, MAXE); b++) C[a][b] = (C[a - 1][b - 1] + C[a - 1][b]) % MOD;
    }
    // chains[e]: ways for one prime's exponent to climb to e over the array
    vector<long long> chains(MAXE + 1);
    for (int e = 0; e <= MAXE; e++) chains[e] = C[e + k - 1][e];

    // smallest prime factor of every number up to n
    vector<int> spf(n + 1);
    for (int i = 0; i <= n; i++) spf[i] = i;
    for (long long p = 2; p * p <= n; p++)
        if (spf[p] == p)
            for (long long q = p * p; q <= n; q += p)
                if (spf[q] == q) spf[q] = p;

    long long answer = 0;
    for (int m = 1; m <= n; m++) {
        long long ways = 1;
        int x = m;
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) { x /= p; e++; }      // exponent of p in m
            ways = ways * chains[e] % MOD;
        }
        answer = (answer + ways) % MOD;              // chains that end at m
    }
    cout << answer << "\n";
    return 0;
}
