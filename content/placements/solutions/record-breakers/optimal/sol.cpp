#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long best;
    cin >> best;                // the first value is always a record
    int count = 1;
    for (int i = 1; i < n; i++) {
        long long x;
        cin >> x;
        if (x > best) {         // strictly bigger than everything before it
            count++;
            best = x;
        }
    }
    cout << count << "\n";
    return 0;
}
