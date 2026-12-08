#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    bool isVowel[256] = {false};          // lookup table: isVowel[c] is true for a e i o u
    for (char v : string("aeiou")) isVowel[(unsigned char)v] = true;
    int count = 0;
    for (char ch : s)
        if (isVowel[(unsigned char)tolower(ch)]) count++;
    cout << count << "\n";
    return 0;
}
