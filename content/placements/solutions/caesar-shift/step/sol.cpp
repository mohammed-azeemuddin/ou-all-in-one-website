#include <bits/stdc++.h>
using namespace std;

int main() {
    long long k;
    cin >> k;
    string message;
    getline(cin, message);   // finish the first line
    getline(cin, message);
    for (char& ch : message) {
        // Move the character forward one place at a time, K times.
        if (isalnum((unsigned char)ch)) {
            for (long long step = 0; step < k; step++) {
                if (ch == 'z') ch = 'a';
                else if (ch == 'Z') ch = 'A';
                else if (ch == '9') ch = '0';
                else ch++;
            }
        }
    }
    cout << message << endl;
    return 0;
}
