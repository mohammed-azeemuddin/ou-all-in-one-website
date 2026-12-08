#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;

    // How many times each letter appears.
    int count[26] = {0};
    for (char ch : s) count[ch - 'a']++;

    // Try every number of pieces k from the largest down; k must divide every count.
    for (int k = s.size(); k >= 1; k--) {
        bool ok = true;
        for (int c = 0; c < 26; c++)
            if (count[c] % k != 0) { ok = false; break; }
        if (ok) { cout << k << "\n"; break; }
    }
    return 0;
}
