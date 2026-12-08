#include <bits/stdc++.h>
using namespace std;

int main() {
    int h;
    cin >> h;
    vector<long long> board(h), leave(h);
    for (auto &x : board) cin >> x;
    for (auto &x : leave) cin >> x;

    long long peak = 0;
    for (int hour = 0; hour < h; hour++) {
        // Guests after this hour = all boarders so far - all leavers so far.
        long long onBoard = 0;
        for (int k = 0; k <= hour; k++) onBoard += board[k] - leave[k];
        peak = max(peak, onBoard);
    }
    cout << peak << "\n";
    return 0;
}
