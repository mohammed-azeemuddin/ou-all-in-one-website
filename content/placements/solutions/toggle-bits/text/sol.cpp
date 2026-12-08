#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;
    cin >> n;
    // Write n in binary, last bit first.
    string bits;
    for (long long x = n; x > 0; x /= 2) bits += char('0' + x % 2);
    reverse(bits.begin(), bits.end());          // e.g. 10 -> "1010"

    long long answer = 0;
    for (char c : bits) {
        int flipped = (c == '1') ? 0 : 1;       // swap 1 and 0
        answer = answer * 2 + flipped;          // read it back as binary
    }
    cout << answer << "\n";
    return 0;
}
