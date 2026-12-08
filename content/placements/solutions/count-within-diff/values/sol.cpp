#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto &x : a) cin >> x;
    long long num, d;
    cin >> num >> d;
    int count = 0;
    for (long long v = num - d; v <= num + d; v++)   // every value within distance D of num
        for (long long x : a)                        // how many times it appears in the array
            if (x == v) count++;
    cout << (count > 0 ? count : -1) << "\n";
    return 0;
}
