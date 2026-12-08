#include <bits/stdc++.h>
using namespace std;

int n, k, r;

bool blocksOk(const vector<int>& colours) {
    // Split the street into blocks and check the count and the sizes.
    vector<int> sizes;
    for (int i = 0; i < n; i++) {
        if (i > 0 && colours[i] == colours[i - 1]) sizes.back()++;
        else sizes.push_back(1);
    }
    return (int)sizes.size() == r && *min_element(sizes.begin(), sizes.end()) >= 2;
}

int main() {
    cin >> n >> k >> r;
    // Count up like an odometer: 1 1 1, 1 1 2, ... lists every colouring in lexicographic order.
    vector<int> colours(n, 1);
    while (true) {
        if (blocksOk(colours)) {
            for (int i = 0; i < n; i++) cout << colours[i] << (i + 1 < n ? " " : "\n");
            return 0;
        }
        int i = n - 1;
        while (i >= 0 && colours[i] == k) colours[i--] = 1;
        if (i < 0) break;               // tried every colouring
        colours[i]++;
    }
    cout << -1 << "\n";
    return 0;
}
