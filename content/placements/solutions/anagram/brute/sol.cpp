#include <bits/stdc++.h>
using namespace std;

// Lowercase the line and drop the spaces.
string clean(const string& line) {
    string out;
    for (char ch : line)
        if (ch != ' ' && ch != '\r') out += tolower((unsigned char)ch);
    return out;
}

int main() {
    string lineA, lineB;
    getline(cin, lineA);
    getline(cin, lineB);
    string a = clean(lineA), b = clean(lineB);

    // For every letter of a, find one matching letter in b and cross it out.
    vector<bool> used(b.size(), false);
    bool ok = a.size() == b.size();
    for (size_t i = 0; ok && i < a.size(); i++) {
        bool found = false;
        for (size_t j = 0; j < b.size(); j++) {
            if (!used[j] && b[j] == a[i]) { used[j] = true; found = true; break; }
        }
        if (!found) ok = false;
    }
    cout << (ok ? "YES" : "NO") << "\n";
    return 0;
}
