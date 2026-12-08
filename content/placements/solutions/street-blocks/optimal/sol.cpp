#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n, k, r;
    cin >> n >> k >> r;

    // R blocks of 2+ houses need 2R houses; two or more blocks need two colours.
    if (2 * r > n || (r > 1 && k < 2)) {
        cout << -1 << "\n";
        return 0;
    }
    vector<int> colours(n - 2 * (r - 1), 1);   // the first block takes every spare house
    for (int b = 1; b < r; b++) {              // every later block has exactly 2 houses
        int c = (b % 2 == 1) ? 2 : 1;
        colours.push_back(c);
        colours.push_back(c);
    }
    for (int i = 0; i < (int)colours.size(); i++)
        cout << colours[i] << (i + 1 < (int)colours.size() ? " " : "\n");
    return 0;
}
