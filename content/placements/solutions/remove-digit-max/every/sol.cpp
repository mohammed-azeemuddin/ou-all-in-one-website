#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    char d;
    cin >> s >> d;
    string best = "";
    for (size_t i = 0; i < s.size(); i++) {
        if (s[i] == d) {
            string candidate = s.substr(0, i) + s.substr(i + 1);   // the number without this copy of d
            if (candidate > best) best = candidate;                // same length, so text order = number order
        }
    }
    cout << best << "\n";
    return 0;
}
