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

    // Anagrams have the same letters, so sorting both gives the same string.
    sort(a.begin(), a.end());
    sort(b.begin(), b.end());
    cout << (a == b ? "YES" : "NO") << "\n";
    return 0;
}
