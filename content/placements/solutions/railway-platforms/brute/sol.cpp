#include <bits/stdc++.h>
using namespace std;

// "HH:MM" -> minutes since midnight
int minutes(const string &t) {
    return stoi(t.substr(0, 2)) * 60 + stoi(t.substr(3, 2));
}

int main() {
    int n;
    cin >> n;
    vector<int> arr(n), dep(n);
    for (int i = 0; i < n; i++) {
        string a, d;
        cin >> a >> d;
        arr[i] = minutes(a);
        dep[i] = minutes(d);
    }

    // The busiest moment is some train's arrival: count the trains present then.
    int best = 0;
    for (int i = 0; i < n; i++) {
        int present = 0;
        for (int j = 0; j < n; j++)
            if (arr[j] <= arr[i] && arr[i] <= dep[j]) present++;
        best = max(best, present);
    }
    cout << best << "\n";
    return 0;
}
