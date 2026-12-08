#include <bits/stdc++.h>
using namespace std;

// "HH:MM" -> minutes since midnight
int minutes(const string &t) {
    return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2));
}

int main() {
    int n;
    cin >> n;
    // change[t]: how the number of trains present changes at minute t.
    vector<int> change(1441, 0);
    for (int i = 0; i < n; i++) {
        string a, d;
        cin >> a >> d;
        change[minutes(a)]++;         // arrives at minute a
        change[minutes(d) + 1]--;     // gone from the minute after it leaves
    }

    int present = 0, best = 0;
    for (int t = 0; t < 1440; t++) {
        present += change[t];
        best = max(best, present);
    }
    cout << best << "\n";
    return 0;
}
