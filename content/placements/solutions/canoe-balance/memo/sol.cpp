#include <bits/stdc++.h>
using namespace std;

vector<vector<int>> groups;
vector<vector<char>> seen;     // seen[idx][front] = 1 if we already explored this state
int total, best;

void choose(int idx, int front) {
    if (seen[idx][front]) return;              // we were here before: same future, skip it
    seen[idx][front] = 1;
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
    map<int, set<int>> families;               // equal weights in a family act the same
    total = 0;
    for (int i = 0; i < n; i++) {
        int f, w;
        cin >> f >> w;
        families[f].insert(w);
        total += w;
    }
    for (auto& p : families) groups.push_back(vector<int>(p.second.begin(), p.second.end()));
    seen.assign(groups.size() + 1, vector<char>(total + 1, 0));
    best = total;
    choose(0, 0);
    cout << best << "\n";
    return 0;
}
