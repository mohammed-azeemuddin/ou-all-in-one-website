#include <bits/stdc++.h>
using namespace std;

string retype(const string& typed) {
    string text = "";
    for (char ch : typed) {
        if (ch == '#') {
            if (!text.empty()) text = text.substr(0, text.size() - 1);   // copy without the last letter
        } else {
            text = text + ch;                                            // copy with the new letter
        }
    }
    return text;
}

int main() {
    string a, b;
    cin >> a >> b;
    cout << (retype(a) == retype(b) ? "YES" : "NO") << endl;
    return 0;
}
