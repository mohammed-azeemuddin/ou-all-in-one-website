#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    // G for odd numbers (green pen), R for even numbers (red pen)
    string colours(n, ' ');
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        colours[i] = (x % 2 != 0) ? 'G' : 'R';
    }
    int switches = 0;
    for (int i = 1; i < n; i++)
        if (colours[i - 1] == 'G' && colours[i] == 'R') switches++;   // green to red
    cout << switches << "\n";
    return 0;
}
