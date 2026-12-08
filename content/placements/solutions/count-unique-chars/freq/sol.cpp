#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    // one pass: how many times does each character appear? (256 possible byte values)
    int freq[256] = {0};
    for (unsigned char ch : s) freq[ch]++;
    // the answer is the number of characters seen exactly once
    int answer = 0;
    for (int c = 0; c < 256; c++)
        if (freq[c] == 1) answer++;
    cout << answer << "\n";
    return 0;
}
