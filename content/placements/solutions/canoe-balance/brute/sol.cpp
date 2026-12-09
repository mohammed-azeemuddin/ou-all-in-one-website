#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> groups;
int total, best;

// families before idx are decided; front = weight in the front so far
void choose(int idx, int front) {
    if (idx == (int)groups.size()) {
        best = min(best, abs(total - 2 * front));
        return;
    }
    choose(idx + 1, front);                    // nobody from this family sits in front
    for (int w : groups[idx]) choose(idx + 1, front + w);   // or exactly one member does
}

int main() {
    int n;
    cin >> n;
    map<int, vector<int>> families;
    total = 0;
    for (int i = 0; i < n; i++) {
        int f, w;
        cin >> f >> w;
        families[f].push_back(w);
        total += w;
    }
    for (auto& p : families) groups.push_back(p.second);
    best = total;
    choose(0, 0);
    cout << best << "\n";
    return 0;
}
