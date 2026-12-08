#include <bits/stdc++.h>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (long long d = 2; d * d <= n; d++)  // a divisor above sqrt(n) pairs with one below it
        if (n % d == 0) return false;
    return true;
}

int main() {
    int L, R;
    cin >> L >> R;
    string out;
    for (int x = L; x <= R; x++)             // test every number in the range
        if (isPrime(x)) out += (out.empty() ? "" : " ") + to_string(x);
    cout << (out.empty() ? "-1" : out) << "\n";
    return 0;
}
