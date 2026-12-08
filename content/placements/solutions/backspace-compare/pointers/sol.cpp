#include <bits/stdc++.h>
using namespace std;

// Move i left to the next letter that is not deleted by a later #; -1 if none.
int prevKept(const string& s, int i) {
    int skip = 0;
    while (i >= 0) {
        if (s[i] == '#') skip++;
        else if (skip > 0) skip--;
        else return i;
        i--;
    }
    return -1;
}

int main() {
    string a, b;
    cin >> a >> b;
    int i = a.size() - 1, j = b.size() - 1;
    bool same = true;
    while (true) {
        i = prevKept(a, i);
        j = prevKept(b, j);
        if (i < 0 || j < 0) { same = (i < 0 && j < 0); break; }   // both must run out together
        if (a[i] != b[j]) { same = false; break; }
        i--; j--;
    }
    cout << (same ? "YES" : "NO") << endl;
    return 0;
}
