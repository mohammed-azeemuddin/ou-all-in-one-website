#include <bits/stdc++.h>
using namespace std;

int main() {
    string a, b;
    cin >> a >> b;
    int m = b.size();

    // prev[j] = length of the longest common piece ending at the previous letter of A and B[j - 1]
    vector<int> prev(m + 1, 0), cur(m + 1, 0);
    long long total = 0;
    for (int i = 1; i <= (int)a.size(); i++) {
        for (int j = 1; j <= m; j++) {
            if (a[i - 1] == b[j - 1]) {
                cur[j] = prev[j - 1] + 1;    // extend the match that ends one letter earlier
                total += cur[j];             // it gives cur[j] equal pairs ending here
            } else {
                cur[j] = 0;
            }
        }
        swap(prev, cur);
    }
    cout << total << "\n";
    return 0;
}
