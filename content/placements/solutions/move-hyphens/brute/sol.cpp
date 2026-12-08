#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();

    // Each time a hyphen is found, slide everything before it one place right
    // and put the hyphen at the very front.
    for (size_t i = 0; i < s.size(); i++) {
        if (s[i] == '-') {
            for (size_t j = i; j > 0; j--) s[j] = s[j - 1];
            s[0] = '-';
        }
    }
    cout << s << "\n";
    return 0;
}
