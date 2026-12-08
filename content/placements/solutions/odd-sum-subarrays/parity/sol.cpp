#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long odd = 0, even = 1;             // prefix sums seen so far; the empty prefix (0) is even
    long long s = 0, count = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        s += x;
        if (s % 2 != 0) {                    // -3 % 2 is -1, so test != 0
            count += even;                   // odd - even = odd
            odd++;
        } else {
            count += odd;                    // even - odd = odd
            even++;
        }
    }
    cout << count << "\n";
    return 0;
}
