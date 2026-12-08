#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    bool endsWith7 = s.back() == '7';
    int r = 0;
    for (char ch : s) r = (r * 10 + (ch - '0')) % 7;   // long division by 7, from the left
    cout << (endsWith7 || r == 0 ? "Buzz" : "Not Buzz") << "\n";
    return 0;
}
