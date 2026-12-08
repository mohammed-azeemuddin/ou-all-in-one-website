#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    string out;
    for (int i = 0; i < n; i++) {
        // count how far s[i] repeats, starting at i (this is redone inside every run)
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        if (i == 0 || s[i] != s[i - 1]) {           // only the start of a run is written out
            out += s[i];
            out += to_string(j - i);
        }
    }
    cout << out << "\n";
    return 0;
}
