#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    for (char& c : s) c = tolower((unsigned char)c);
    string answer = "YES";
    // Search the whole line for each letter; one missing letter is enough for NO.
    for (char letter = 'a'; letter <= 'z'; letter++) {
        bool found = false;
        for (char c : s) {
            if (c == letter) { found = true; break; }
        }
        if (!found) { answer = "NO"; break; }
    }
    cout << answer << endl;
    return 0;
}
