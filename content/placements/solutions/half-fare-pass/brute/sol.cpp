#include <bits/stdc++.h>
using namespace std;

int n;
long long m, h, c;
vector<long long> pay, fare;

// buyDay = -1 means never buy. Returns the final money, or -1 if it ever goes below 0.
long long simulate(int buyDay) {
    long long money = m;
    for (int i = 0; i < n; i++) {
        long long f = fare[i];
        if (i == buyDay) money -= c;
        if (buyDay != -1 && i >= buyDay) f = (f + 1) / 2;
        money += pay[i] - h - f;
        if (money < 0) return -1;
    }
    return money;
}

int main() {
    scanf("%d %lld %lld %lld", &n, &m, &h, &c);
    pay.resize(n);
    fare.resize(n);
    for (auto &v : pay) scanf("%lld", &v);
    for (auto &v : fare) scanf("%lld", &v);
    long long best = -1;
    for (int buy = -1; buy < n; buy++) best = max(best, simulate(buy));
    printf("%lld\n", best);
    return 0;
}
