#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    // While both kinds are present, remove one * and one # together.
    while (true) {
        size_t star = s.find('*'), hash = s.find('#');
        if (star == string::npos || hash == string::npos) break;
        s.erase(max(star, hash), 1);   // erase the later one first so the other position stays valid
        s.erase(min(star, hash), 1);
    }
    // Only one kind (or nothing) is left now.
    int left = s.size();
    cout << (!s.empty() && s[0] == '#' ? -left : left) << endl;
    return 0;
}
