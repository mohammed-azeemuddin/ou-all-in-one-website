#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int n = s.size(), best = 0;
    for (int i = 0; i < n; i++) {           // every start
        int balance = 0;                    // (number of 1s) - (number of 0s) in s[i..j]
        for (int j = i; j < n; j++) {       // every end, growing the substring
            balance += (s[j] == '1') ? 1 : -1;
            if (balance == 0) best = max(best, j - i + 1);
        }
    }
    cout << best << "\n";
    return 0;
}
