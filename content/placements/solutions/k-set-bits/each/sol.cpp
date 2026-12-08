#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int count = 0;
    for (int x = 0; x < n; x++) {
        int ones = 0;
        for (int y = x; y > 0; y >>= 1) ones += y & 1;   // add the last bit, then drop it
        if (ones == k) count++;
    }
    cout << count << "\n";
    return 0;
}
