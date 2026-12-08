#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    int n = s.size(), answer = 0;
    for (int i = 0; i < n; i++) {
        // count how many times s[i] appears, scanning the whole string
        int count = 0;
        for (int j = 0; j < n; j++) {
            if (s[j] == s[i]) {
                count++;
                if (count > 1) break;   // a second copy: s[i] is repeated, stop early
            }
        }
        if (count == 1) answer++;
    }
    cout << answer << "\n";
    return 0;
}
