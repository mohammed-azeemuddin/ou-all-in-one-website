#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    int diff = 0;                    // odd count minus even count so far
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        if (x % 2 != 0) diff++;      // odd
        else diff--;                 // even
    }
    cout << diff << "\n";
    return 0;
}
