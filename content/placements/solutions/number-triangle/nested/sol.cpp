#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++)              // row i
        for (int j = 1; j <= i; j++)          // numbers 1 to i
            cout << j << (j < i ? ' ' : '\n');
    return 0;
}
