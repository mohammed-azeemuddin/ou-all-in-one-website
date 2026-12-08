#include <bits/stdc++.h>
using namespace std;

int main() {
    long long x, y;
    cin >> x >> y;
    long long lo = (x / y) * y;       // C++ rounds towards zero...
    if (lo > x) lo -= y;              // ...so step down for negative x
    long long hi = lo + y;
    cout << (hi - x <= x - lo ? hi : lo) << "\n";   // a tie goes to the larger one
    return 0;
}
