#include <bits/stdc++.h>
using namespace std;

bool valid(const string &s) {
    bool digit = false, upper = false, lower = false, special = false;
    for (char c : s) {
        if (isdigit(c)) digit = true;
        else if (isupper(c)) upper = true;
        else if (islower(c)) lower = true;
        else special = true;          // not a letter or digit
    }
    return s.size() >= 8 && digit && upper && lower && special;
}

// move one place forward, wrapping around
char nextChar(char c) {
    if (c == 'Z') return 'A';
    if (c == 'z') return 'a';
    if (c == '9') return '0';
    return c + 1;
}

int main() {
    string s;
    int n;
    cin >> s >> n;
    if (!valid(s)) {
        cout << "Error!\n";
        return 0;
    }
    for (char &c : s)
        if (isalnum(c))
            for (int k = 0; k < n; k++) c = nextChar(c);   // N single steps
    cout << s << "\n";
    return 0;
}
