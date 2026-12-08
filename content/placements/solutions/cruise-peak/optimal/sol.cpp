#include <bits/stdc++.h>
using namespace std;

int main() {
    int h;
    cin >> h;
    vector<long long> board(h), leave(h);
    for (auto &x : board) cin >> x;
    for (auto &x : leave) cin >> x;

    long long onBoard = 0, peak = 0;    // the ship starts empty
    for (int hour = 0; hour < h; hour++) {
        onBoard += board[hour] - leave[hour];
        peak = max(peak, onBoard);
    }
    cout << peak << "\n";
    return 0;
}
