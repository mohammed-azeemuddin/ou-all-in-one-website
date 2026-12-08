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

int main() {
    string s;
    int n;
    cin >> s >> n;
    if (!valid(s)) {
        cout << "Error!\n";
        return 0;
    }
    // place in the alphabet (or digits), plus n, wrapped with the remainder
    for (char &c : s) {
        if (isupper(c)) c = (c - 'A' + n) % 26 + 'A';
        else if (islower(c)) c = (c - 'a' + n) % 26 + 'a';
        else if (isdigit(c)) c = (c - '0' + n) % 10 + '0';
    }
    cout << s << "\n";
    return 0;
}
