#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<string> colours(n);
    unordered_map<string, int> count;   // colour -> how many balloons have it
    for (auto &c : colours) {
        cin >> c;
        count[c]++;
    }

    string answer = "All are even";
    for (const string &c : colours) {   // walk in the original order
        if (count[c] % 2 == 1) {
            answer = c;
            break;
        }
    }
    cout << answer << "\n";
    return 0;
}
