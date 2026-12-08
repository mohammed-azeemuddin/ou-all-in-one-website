#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int balance = 0;
    for (char c : s) {
        if (c == '*') balance++;
        else if (c == '#') balance--;
    }
    cout << balance << endl;
    return 0;
}
