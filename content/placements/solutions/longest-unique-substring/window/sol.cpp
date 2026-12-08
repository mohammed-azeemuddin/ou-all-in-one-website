#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    vector<int> last(256, -1);   // character -> the last position where we saw it
    int left = 0, best = 0;      // the window s[left..i] never has a repeat
    for (int i = 0; i < (int)s.size(); i++) {
        unsigned char c = s[i];
        if (last[c] >= left) left = last[c] + 1;   // jump just past the old copy
        last[c] = i;
        best = max(best, i - left + 1);
    }
    cout << best << endl;
    return 0;
}
