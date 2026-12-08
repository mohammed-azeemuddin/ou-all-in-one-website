#include <bits/stdc++.h>
using namespace std;

const long long MOD = 1000000007LL;
string s;
int n, m, g;

// note `last` was just recorded as note number `picked`; count every way to finish
long long countFrom(int last, int picked) {
    if (picked == m) return 1;
    long long total = 0;
    for (int p = last + 1; p < n; p++) {
        if (p - last - 1 > g) break;          // skipped too many notes
        if (s[p] != s[last])                  // two recorded notes in a row must differ
            total = (total + countFrom(p, picked + 1)) % MOD;
    }
    return total;
}

int main() {
    cin >> s >> m >> g;
    n = s.size();
    long long answer = 0;
    for (int i = 0; i < n; i++)               // try every note as the first recorded one
        answer = (answer + countFrom(i, 1)) % MOD;
    cout << answer << "\n";
    return 0;
}
