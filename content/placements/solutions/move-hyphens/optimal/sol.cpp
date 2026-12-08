#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();

    // One pass: count the hyphens and collect the other characters in order.
    int hyphens = 0;
    string others;
    for (char ch : s) {
        if (ch == '-') hyphens++;
        else others += ch;
    }
    cout << string(hyphens, '-') + others << "\n";
    return 0;
}
