#include <bits/stdc++.h>
using namespace std;

int n, G;
long long s;
vector<long long> slope, length;
vector<vector<long long>> memo;      // memo[i][h] = cost(i, h), or -1 if not solved yet

// cheapest cost of segments 0..i, riding segment i in gear h
long long cost(int i, int h) {
    if (memo[i][h] != -1) return memo[i][h];          // already solved
    long long ride = llabs(slope[i] - h) * length[i];
    if (i == 0) return ride;                            // no gear change before it
    long long best = LLONG_MAX;
    for (int g = 1; g <= G; g++)                        // try every gear for the segment before
        best = min(best, cost(i - 1, g) + s * abs(g - h));
    return memo[i][h] = ride + best;                    // write it down
}

int main() {
    cin >> n >> G >> s;
    slope.resize(n);
    length.resize(n);
    for (int i = 0; i < n; i++) cin >> slope[i] >> length[i];
    memo.assign(n, vector<long long>(G + 1, -1));
    long long best = LLONG_MAX;
    for (int h = 1; h <= G; h++) best = min(best, cost(n - 1, h));
    cout << best << "\n";
    return 0;
}
