#include <bits/stdc++.h>
using namespace std;

int main() {
    long long V, W;
    cin >> V >> W;
    // If every vehicle had 2 wheels there would be 2V wheels.
    // Each four-wheeler adds 2 more, so four = (W - 2V) / 2.
    if (W % 2 == 1 || W < 2 * V || W > 4 * V) {
        cout << "INVALID\n";                        // odd wheels, too few, or too many
    } else {
        long long four = (W - 2 * V) / 2;
        cout << V - four << " " << four << "\n";
    }
    return 0;
}
