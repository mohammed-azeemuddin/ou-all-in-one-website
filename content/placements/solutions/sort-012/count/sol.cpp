#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> a(n);
    int count[3] = {0, 0, 0};
    for (int &x : a) {                    // pass 1: count each value
        cin >> x;
        count[x]++;
    }
    int k = 0;
    for (int v = 0; v < 3; v++)           // pass 2: write them back in order
        for (int c = 0; c < count[v]; c++) a[k++] = v;
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
