#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    string s;
    long long cash, A, B;
    cin >> n >> s >> cash >> A >> B;
    const long long MOD = 1000000007LL;

    vector<int> ones, zeros;                    // highest position first
    for (int i = 0; i < n; i++) (s[i] == '1' ? ones : zeros).push_back(i);
    int o = ones.size(), z = zeros.size();

    string best = s;
    // Try every number of swaps w and every number of flips f that we can pay for.
    for (int w = 0; w <= min(o, z); w++) {
        if (w * A > cash) break;
        long long mostFlips = min((long long)(o - w), (cash - w * A) / B);
        for (int f = 0; f <= mostFlips; f++) {
            string t = s;
            for (int k = 0; k < w + f; k++) t[ones[k]] = '0';     // clear the top w + f ones
            for (int k = z - w; k < z; k++) t[zeros[k]] = '1';    // swapped 1s land on the lowest zeros
            if (t < best) best = t;           // same length, so string order = number order
        }
    }

    long long value = 0;
    for (char ch : best) value = (value * 2 + (ch - '0')) % MOD;
    cout << value << "\n";
    return 0;
}
