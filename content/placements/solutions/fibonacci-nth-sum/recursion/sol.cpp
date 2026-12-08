#include <bits/stdc++.h>
using namespace std;

// straight from the definition
long long fib(int n) {
    if (n <= 2) return 1;
    return fib(n - 1) + fib(n - 2);
}

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 1; i <= n; i++) total += fib(i);
    cout << fib(n) << " " << total << "\n";
    return 0;
}
