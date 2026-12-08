#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;

    int w = 0;                  // a[0 .. w-1] are the even numbers placed so far
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) {
            long long x = a[i];
            for (int k = i; k > w; k--) a[k] = a[k - 1];   // shift the odd block right
            a[w++] = x;         // the even number takes the freed place
        }
    }
    for (int i = 0; i < n; i++) cout << a[i] << (i + 1 < n ? " " : "\n");
    return 0;
}
