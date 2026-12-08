#include <bits/stdc++.h>
using namespace std;

int main() {
    long long n;               // up to 10^18 fits in long long
    cin >> n;
    cout << (n % 10 == 7 || n % 7 == 0 ? "Buzz" : "Not Buzz") << "\n";
    return 0;
}
