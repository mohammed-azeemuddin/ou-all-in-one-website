#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    long long c;
    cin >> n >> c;
    vector<int> rem;                       // stalls that a 5-rupee note can't pay exactly
    for (int i = 0; i < n; i++) {
        int p;
        cin >> p;
        if (p % 5 != 0) rem.push_back(p % 5);
    }
    int m = rem.size();
    long long best = -1;
    // Try every set of stalls to pay with notes only: notes[i] = 1 means stall i gets change.
    // The sets are counted like a binary number, from 00...0 up to 11...1.
    vector<int> notes(m, 0);
    while (true) {
        long long change = 0, coins = c;
        for (int i = 0; i < m; i++) {
            if (notes[i]) {
                change += 5 - rem[i];      // notes only: 5 - r coins come back
                coins += 5 - rem[i];
            } else {
                coins -= rem[i];           // pay r coins, no change
            }
        }
        // Collect all the change first, then spend: the plan works if coins never go negative.
        if (coins >= 0 && (best < 0 || change < best)) best = change;
        int i = 0;                         // next set: add 1 to the binary number
        while (i < m && notes[i] == 1) notes[i++] = 0;
        if (i == m) break;                 // every set has been tried
        notes[i] = 1;
    }
    cout << best << endl;
    return 0;
}
