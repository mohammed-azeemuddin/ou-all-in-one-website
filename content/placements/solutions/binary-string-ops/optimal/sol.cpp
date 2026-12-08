#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int value = s[0] - '0';
    // Operators sit at odd positions; the bit after each one is its right side.
    for (size_t i = 1; i + 1 < s.size(); i += 2) {
        char op = s[i];
        int bit = s[i + 1] - '0';
        if (op == 'A') value &= bit;        // AND
        else if (op == 'B') value |= bit;   // OR
        else value ^= bit;                  // C = XOR
    }
    cout << value << "\n";
    return 0;
}
