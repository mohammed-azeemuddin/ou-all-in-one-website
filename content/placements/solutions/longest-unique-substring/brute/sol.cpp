#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size(), best = 0;
    // Try every substring s[i..j] and check it for a repeated character.
    for (int i = 0; i < n; i++) {
        for (int j = i; j < n; j++) {
            bool seen[256] = {false};
            bool unique = true;
            for (int k = i; k <= j; k++) {
                unsigned char c = s[k];
                if (seen[c]) { unique = false; break; }
                seen[c] = true;
            }
            if (unique) best = max(best, j - i + 1);
        }
    }
    cout << best << endl;
    return 0;
}
