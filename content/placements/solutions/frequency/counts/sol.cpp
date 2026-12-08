#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    int count[26] = {0};           // count[k] = how many times letter k ('a' + k) appears
    string order;                  // letters in order of first appearance
    for (char ch : s) {
        if (++count[ch - 'a'] == 1) order += ch;   // first time we see this letter
    }
    for (size_t i = 0; i < order.size(); i++)
        cout << order[i] << count[order[i] - 'a'] << (i + 1 < order.size() ? " " : "\n");
    return 0;
}
