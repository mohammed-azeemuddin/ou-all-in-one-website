#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    string result = "";
    for (char ch : s)
        result = ch + result;    // put each character in front: a new string is built every time
    cout << result << "\n";
    return 0;
}
