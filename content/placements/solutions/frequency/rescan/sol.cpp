#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;
    string done;                   // characters already counted, in order of first appearance
    vector<string> parts;
    for (char ch : s) {
        if (done.find(ch) != string::npos) continue;   // already counted
        done += ch;
        int count = 0;
        for (char other : s)       // scan the whole word again to count ch
            if (other == ch) count++;
        parts.push_back(string(1, ch) + to_string(count));
    }
    for (size_t i = 0; i < parts.size(); i++)
        cout << parts[i] << (i + 1 < parts.size() ? " " : "\n");
    return 0;
}
