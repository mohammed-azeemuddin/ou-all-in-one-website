#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size();
    string out;
    int count = 1;                                  // length of the current run so far
    for (int i = 1; i <= n; i++) {
        if (i < n && s[i] == s[i - 1]) {
            count++;                                // the run goes on
        } else {
            out += s[i - 1];                        // the run ended at i - 1: write it out
            out += to_string(count);
            count = 1;
        }
    }
    cout << out << "\n";
    return 0;
}
