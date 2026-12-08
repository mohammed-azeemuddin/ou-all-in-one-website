#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    bool ticked[26] = {false};   // one box per letter
    int count = 0;               // how many boxes are ticked
    for (char c : s) {
        c = tolower((unsigned char)c);
        if (c >= 'a' && c <= 'z' && !ticked[c - 'a']) {
            ticked[c - 'a'] = true;
            count++;
        }
    }
    cout << (count == 26 ? "YES" : "NO") << endl;
    return 0;
}
