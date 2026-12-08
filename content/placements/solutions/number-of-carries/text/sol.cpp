#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    size_t width = max(a.size(), b.size());
    a = string(width - a.size(), '0') + a;   // put zeros in front so both have the same length
    b = string(width - b.size(), '0') + b;

    int carry = 0, count = 0;
    for (int i = (int)width - 1; i >= 0; i--) {   // last column first, like on paper
        int s = (a[i] - '0') + (b[i] - '0') + carry;
        carry = s >= 10 ? 1 : 0;
        count += carry;
    }
    cout << count << "\n";
    return 0;
}
