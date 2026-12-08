#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> colours(n);
    for (auto &c : colours) cin >> c;

    string answer = "All are even";
    for (int i = 0; i < n; i++) {
        // Scan the whole list to count this colour.
        int count = 0;
        for (int j = 0; j < n; j++)
            if (colours[j] == colours[i]) count++;
        if (count % 2 == 1) {
            answer = colours[i];    // the first odd colour we meet appeared first
            break;
        }
    }
    cout << answer << "\n";
    return 0;
}
