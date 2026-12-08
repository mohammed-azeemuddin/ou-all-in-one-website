#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    int count = 0, low = -1, high = -1;
    for (int pos = 0; n > 0; pos++) {
        if (n % 2 == 1) {              // the bit at this position is 1
            count++;
            if (low == -1) low = pos;  // the first 1 from the right
            high = pos;                // the latest 1 seen so far
        }
        n /= 2;                        // move to the next bit
    }
    cout << count << "#" << low << "#" << high << "\n";
    return 0;
}
