#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    string row;
    for (int i = 1; i <= n; i++) {
        if (i > 1) row += ' ';
        row += to_string(i);              // row i = row i - 1 plus " i"
        cout << row << "\n";
    }
    return 0;
}
