#include <bits/stdc++.h>
using namespace std;

int main() {
    long long k;
    cin >> k;
    string message;
    getline(cin, message);   // finish the first line
    getline(cin, message);
    int letterShift = k % 26, digitShift = k % 10;   // a full cycle changes nothing
    for (char& ch : message) {
        if (ch >= 'a' && ch <= 'z') ch = 'a' + (ch - 'a' + letterShift) % 26;
        else if (ch >= 'A' && ch <= 'Z') ch = 'A' + (ch - 'A' + letterShift) % 26;
        else if (ch >= '0' && ch <= '9') ch = '0' + (ch - '0' + digitShift) % 10;
        // other characters stay the same
    }
    cout << message << endl;
    return 0;
}
