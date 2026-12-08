#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long first = 0, middle = 0, third = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        // slide the window: drop the oldest number, read the new one
        first = middle;
        middle = third;
        cin >> third;
        if (i >= 2 && first + third == middle) count++;
    }
    cout << count << "\n";
    return 0;
}
