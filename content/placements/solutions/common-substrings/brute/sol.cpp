#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int n = a.size(), m = b.size();

    long long total = 0;
    for (int i = 0; i < n; i++) {            // every start in A
        for (int j = 0; j < m; j++) {        // every start in B
            int length = 0;
            // grow the two pieces together while their letters match;
            // every length we reach is one more equal pair
            while (i + length < n && j + length < m && a[i + length] == b[j + length]) {
                length++;
                total++;
            }
        }
    }
    cout << total << "\n";
    return 0;
}
