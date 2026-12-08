#include <bits/stdc++.h>
using namespace std;

string finalText(const string& typed) {
    string st;   // used as a stack: push_back and pop_back at the end
    for (char ch : typed) {
        if (ch == '#') {
            if (!st.empty()) st.pop_back();   // backspace removes the last letter, if any
        } else {
            st.push_back(ch);
        }
    }
    return st;
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << (finalText(a) == finalText(b) ? "YES" : "NO") << endl;
    return 0;
}
