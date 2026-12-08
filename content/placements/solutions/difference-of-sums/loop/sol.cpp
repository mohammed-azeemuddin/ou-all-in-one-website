#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, m;
    cin >> n >> m;
    long long divisible = 0, others = 0;   // the sums can pass 2^31, so use long long
    for (long long x = 1; x <= m; x++) {
        if (x % n == 0) divisible += x;
        else others += x;
    }
    cout << llabs(divisible - others) << "\n";
    return 0;
}
