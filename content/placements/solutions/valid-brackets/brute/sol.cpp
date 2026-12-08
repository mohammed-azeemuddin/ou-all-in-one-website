#include <bits/stdc++.h>
using namespace std;

bool isPair(char a, char b) {
    return (a == '(' && b == ')') || (a == '[' && b == ']') || (a == '{' && b == '}');
}

int main() {
    string s;
    cin >> s;
    while (true) {
        // Find the first opening bracket that is directly followed by its own closing bracket.
        int found = -1;
        for (int i = 0; i + 1 < (int)s.size(); i++) {
            if (isPair(s[i], s[i + 1])) { found = i; break; }
        }
        if (found == -1) break;     // stuck: nothing more can be deleted
        s.erase(found, 2);          // delete the pair and start again
    }
    cout << (s.empty() ? "YES" : "NO") << endl;
    return 0;
}
