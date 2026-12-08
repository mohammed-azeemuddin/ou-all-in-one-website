#include <bits/stdc++.h>
using namespace std;

int main() {
    long long V, W;
    cin >> V >> W;
    for (long long four = 0; four <= V; four++) {   // try every possible number of four-wheelers
        long long two = V - four;
        if (2 * two + 4 * four == W) {              // do the wheels add up?
            cout << two << " " << four << "\n";
            return 0;
        }
    }
    cout << "INVALID\n";
    return 0;
}
