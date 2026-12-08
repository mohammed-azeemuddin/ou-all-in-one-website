#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    // trim spaces and line endings from both ends
    s.erase(0, s.find_first_not_of(" \t\r\n"));
    s.erase(s.find_last_not_of(" \t\r\n") + 1);
    int i = 0, j = (int)s.size() - 1;     // one index at each end
    bool ok = true;
    while (i < j) {
        if (tolower(s[i]) != tolower(s[j])) {
            ok = false;                   // mismatch: no need to look further
            break;
        }
        i++;
        j--;
    }
    cout << (ok ? "YES" : "NO") << "\n";
    return 0;
}
