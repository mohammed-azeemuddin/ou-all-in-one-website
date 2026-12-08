#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    char d;
    cin >> s >> d;
    int remove = -1;
    for (int i = 0; i < (int)s.size(); i++) {
        if (s[i] == d) {
            remove = i;                                        // remember the last copy seen so far
            if (i + 1 < (int)s.size() && s[i + 1] > d) break;  // a bigger digit moves left: best choice
        }
    }
    cout << s.substr(0, remove) + s.substr(remove + 1) << "\n";
    return 0;
}
