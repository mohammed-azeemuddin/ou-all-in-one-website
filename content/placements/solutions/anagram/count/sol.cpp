#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    getline(cin, a);
    getline(cin, b);

    // Add 1 for each letter of a and take 1 away for each letter of b (spaces ignored).
    int count[256] = {0};
    for (unsigned char ch : a) if (ch != ' ' && ch != '\r') count[tolower(ch)]++;
    for (unsigned char ch : b) if (ch != ' ' && ch != '\r') count[tolower(ch)]--;

    // Anagrams only if every letter ends back at 0.
    bool ok = true;
    for (int c = 0; c < 256; c++) if (count[c] != 0) ok = false;
    cout << (ok ? "YES" : "NO") << "\n";
    return 0;
}
