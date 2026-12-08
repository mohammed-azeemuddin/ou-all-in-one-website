#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> tails;    // tails[k] = smallest number that ends an increasing subsequence of length k + 1
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        auto it = lower_bound(tails.begin(), tails.end(), x);   // first tail >= x
        if (it == tails.end()) tails.push_back(x);              // x makes a longer subsequence
        else *it = x;                                           // a smaller ending for that length
    }
    cout << tails.size() << "\n";
    return 0;
}
