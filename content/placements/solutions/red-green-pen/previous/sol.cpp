#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long x;
    cin >> x;
    bool prevOdd = (x % 2 != 0);          // was the previous number written in green?
    int switches = 0;
    for (int i = 1; i < n; i++) {
        cin >> x;
        bool odd = (x % 2 != 0);
        if (prevOdd && !odd) switches++;  // green to red
        prevOdd = odd;
    }
    cout << switches << "\n";
    return 0;
}
