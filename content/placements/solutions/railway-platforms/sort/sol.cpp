#include <bits/stdc++.h>
using namespace std;

// "HH:MM" -> minutes since midnight
int minutes(const string &t) {
    return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2));
}

int main() {
    int n;
    cin >> n;
    // Event (time, kind): kind 0 = arrival, 1 = departure, so at the same minute arrivals sort first.
    vector<pair<int, int>> events;
    for (int i = 0; i < n; i++) {
        string a, d;
        cin >> a >> d;
        events.push_back({minutes(a), 0});
        events.push_back({minutes(d), 1});
    }
    sort(events.begin(), events.end());

    int present = 0, best = 0;
    for (auto &e : events) {
        if (e.second == 0) best = max(best, ++present);
        else present--;
    }
    cout << best << "\n";
    return 0;
}
