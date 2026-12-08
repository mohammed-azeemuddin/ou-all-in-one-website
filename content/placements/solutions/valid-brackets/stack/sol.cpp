#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<char> st;
    bool ok = true;
    for (char ch : s) {
        if (ch == '(' || ch == '[' || ch == '{') {
            st.push_back(ch);
        } else {
            char want = (ch == ')') ? '(' : (ch == ']') ? '[' : '{';
            if (st.empty() || st.back() != want) { ok = false; break; }  // nothing to close, or the wrong type
            st.pop_back();
        }
    }
    // Every opening bracket must have been closed.
    cout << (ok && st.empty() ? "YES" : "NO") << endl;
    return 0;
}
