#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    while (!s.empty() && isspace((unsigned char)s.back())) s.pop_back();

    int n = s.size();
    // For each character from the left, count how often it appears in the whole string.
    for (int i = 0; i < n; i++) {
        int times = 0;
        for (int j = 0; j < n; j++)
            if (s[j] == s[i]) times++;
        if (times == 1) {
            cout << s[i] << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
