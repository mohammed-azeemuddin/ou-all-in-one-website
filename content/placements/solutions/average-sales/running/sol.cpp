#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Add price × quantity as each item is read; nothing else needs to be kept.
    double total = 0.0;
    for (int i = 0; i < n; i++) {
        string name;
        double price, qty;
        cin >> name >> price >> qty;
        total += price * qty;
    }
    printf("%.2f\n", total / n);
    return 0;
}
