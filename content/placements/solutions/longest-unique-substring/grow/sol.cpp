#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size(), best = 0;
    for (int i = 0; i < n; i++) {
        bool seen[256] = {false};
        int len = 0;
        // Grow the substring from i until the next character is a repeat.
        for (int j = i; j < n; j++) {
            unsigned char c = s[j];
            if (seen[c]) break;
            seen[c] = true;
            len++;
        }
        best = max(best, len);
    }
    cout << best << endl;
    return 0;
}
