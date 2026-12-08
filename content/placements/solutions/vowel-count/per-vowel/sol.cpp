#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    string vowels = "aeiouAEIOU";
    int total = 0;
    for (char v : vowels)            // one full scan of the line for each vowel
        for (char ch : s)
            if (ch == v) total++;
    cout << total << "\n";
    return 0;
}
