#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<long long> rating(n);
    vector<int> topic(n);
    for (int i = 0; i < n; i++) cin >> rating[i] >> topic[i];
    int k, q;
    cin >> k >> q;

    vector<bool> taken(n, false);
    map<int, int> used;      // topic -> speakers chosen with it
    long long total = 0;
    for (int round = 0; round < k; round++) {
        // Scan everyone for the best speaker whose topic still has room.
        int pick = -1;
        for (int i = 0; i < n; i++)
            if (!taken[i] && used[topic[i]] < q && (pick == -1 || rating[i] > rating[pick]))
                pick = i;
        if (pick == -1) break;               // nobody left who is allowed
        taken[pick] = true;
        used[topic[pick]]++;
        total += rating[pick];
    }
    cout << total << "\n";
    return 0;
}
