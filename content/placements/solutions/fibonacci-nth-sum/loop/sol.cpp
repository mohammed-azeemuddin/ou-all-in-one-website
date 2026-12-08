#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long a = 1, b = 1, total = 0, last = 0;   // a = current term, b = the next one
    for (int i = 0; i < n; i++) {
        total += a;
        last = a;
        long long next = a + b;                    // step forward one term
        a = b;
        b = next;
    }
    cout << last << " " << total << "\n";
    return 0;
}
