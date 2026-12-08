#include <bits/stdc++.h>
using namespace std;

map<vector<int>, long long> memo;

// cheapest way to fold this strip of stacked weights down to one square
long long best(const vector<int> &strip) {
    int len = strip.size();
    if (len == 1) return 0;
    auto it = memo.find(strip);
    if (it != memo.end()) return it->second;

    long long answer = LLONG_MAX;
    for (int k = 1; k < len; k++) {             // fold between square k - 1 and square k
        vector<int> left(strip.begin(), strip.begin() + k);
        vector<int> right(strip.begin() + k, strip.end());
        long long cost = 0;
        vector<int> rest;
        if (left.size() <= right.size()) {      // lift the left side onto the right
            for (int x : left) cost += x;
            for (int d = 0; d < (int)left.size(); d++) right[d] += left[left.size() - 1 - d];
            rest = right;
        } else {                                // lift the right side onto the left
            for (int x : right) cost += x;
            for (int d = 0; d < (int)right.size(); d++) left[left.size() - 1 - d] += right[d];
            rest = left;
        }
        answer = min(answer, cost + best(rest));
    }
    memo[strip] = answer;
    return answer;
}

int main() {
    int n;
    cin >> n;
    vector<int> w(n);
    for (auto &x : w) cin >> x;
    cout << best(w) << "\n";
    return 0;
}
