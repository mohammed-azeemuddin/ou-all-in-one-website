#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    long long total = n * (n + 1) / 2;   // 1 + 2 + ... + N, can pass 32 bits
    long long have = 0;
    for (int i = 0; i < n - 1; i++) {
        long long x;
        cin >> x;
        have += x;
    }
    cout << total - have << "\n";
    return 0;
}
