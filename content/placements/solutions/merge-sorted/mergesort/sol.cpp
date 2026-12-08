#include <bits/stdc++.h>
using namespace std;

vector<long long> mergeSort(const vector<long long> &arr) {
    if (arr.size() <= 1) return arr;
    size_t mid = arr.size() / 2;
    vector<long long> left = mergeSort(vector<long long>(arr.begin(), arr.begin() + mid));   // sort each half
    vector<long long> right = mergeSort(vector<long long>(arr.begin() + mid, arr.end()));
    vector<long long> out;
    size_t i = 0, j = 0;
    while (i < left.size() && j < right.size())              // merge the two sorted halves
        out.push_back(left[i] <= right[j] ? left[i++] : right[j++]);
    while (i < left.size()) out.push_back(left[i++]);
    while (j < right.size()) out.push_back(right[j++]);
    return out;
}

int main() {
    int n, m;
    cin >> n;
    vector<long long> all(n);
    for (auto &x : all) cin >> x;
    cin >> m;
    for (int k = 0; k < m; k++) {                            // join both arrays
        long long x;
        cin >> x;
        all.push_back(x);
    }
    vector<long long> sorted = mergeSort(all);
    for (size_t k = 0; k < sorted.size(); k++) cout << sorted[k] << (k + 1 < sorted.size() ? ' ' : '\n');
    return 0;
}
