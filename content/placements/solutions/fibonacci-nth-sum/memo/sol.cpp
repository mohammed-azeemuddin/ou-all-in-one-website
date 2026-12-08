#include <bits/stdc++.h>
using namespace std;

long long memo[100];                  // memo[i] = F(i), 0 while unknown

long long fib(int i) {
    if (i <= 2) return 1;
    if (memo[i] == 0) memo[i] = fib(i - 1) + fib(i - 2);   // work it out only once
    return memo[i];
}

int main() {
    int n;
    cin >> n;
    long long total = 0;
    for (int i = 1; i <= n; i++) total += fib(i);
    cout << fib(n) << " " << total << "\n";
    return 0;
}
