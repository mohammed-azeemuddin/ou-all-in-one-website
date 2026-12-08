#include <bits/stdc++.h>
using namespace std;

bool isPrime(int n) {
    if (n < 2) return false;
    for (int d = 2; d < n; d++)             // try every possible divisor below n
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
