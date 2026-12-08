#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;

    // Store every item first: name, price and quantity.
    vector<string> names(n);
    vector<double> prices(n), qtys(n);
    for (int i = 0; i < n; i++) cin >> names[i] >> prices[i] >> qtys[i];

    // Then add up price × quantity for every item.
    double total = 0.0;
    for (int i = 0; i < n; i++) total += prices[i] * qtys[i];
    printf("%.2f\n", total / n);
    return 0;
}
