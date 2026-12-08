#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long e;                      // points can grow past 2^31
    cin >> n >> e;
    vector<long long> power(n), bonus(n);
    for (auto& p : power) cin >> p;
    for (auto& b : bonus) cin >> b;

    vector<bool> fought(n, false);
    int count = 0;
    while (true) {
        // find the weakest monster not fought yet
        int weakest = -1;
        for (int i = 0; i < n; i++)
            if (!fought[i] && (weakest == -1 || power[i] < power[weakest])) weakest = i;
        if (weakest == -1 || e < power[weakest]) break;   // none left, or even the weakest is too strong
        fought[weakest] = true;
        e += bonus[weakest];
        count++;
    }
    cout << count << "\n";
    return 0;
}
