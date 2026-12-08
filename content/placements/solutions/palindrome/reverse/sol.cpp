#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    // trim spaces and line endings from both ends
    s.erase(0, s.find_first_not_of(" \t\r\n"));
    s.erase(s.find_last_not_of(" \t\r\n") + 1);
    for (char &c : s) c = tolower(c);            // ignore case
    string rev(s.rbegin(), s.rend());            // a copy in reverse order
    cout << (s == rev ? "YES" : "NO") << "\n";
    return 0;
}
