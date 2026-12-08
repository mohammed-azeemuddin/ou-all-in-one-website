#include <bits/stdc++.h>
using namespace std;

int main() {
    string s;
    cin >> s;

    // How many times each letter appears.
    int count[26] = {0};
    for (char ch : s) count[ch - 'a']++;

    // The answer is the GCD of all the counts (gcd(g, 0) = g, so missing letters change nothing).
    int g = 0;
    for (int c = 0; c < 26; c++) g = gcd(g, count[c]);   // std::gcd from <numeric>
    cout << g << "\n";
    return 0;
}
