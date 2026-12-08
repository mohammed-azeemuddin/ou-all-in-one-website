#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    while (!s.empty() && isspace((unsigned char)s.back())) s.pop_back();

    // First pass: count every character (one box per possible byte value).
    int count[256] = {0};
    for (unsigned char ch : s) count[ch]++;

    // Second pass: the first character with count 1 is the answer.
    for (unsigned char ch : s) {
        if (count[ch] == 1) {
            cout << (char)ch << "\n";
            return 0;
        }
    }
    cout << -1 << "\n";
    return 0;
}
