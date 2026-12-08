#include <bits/stdc++.h>
using namespace std;

int main() {
    string line, w;
    getline(cin, line);
    vector<string> words;
    stringstream ss(line);
    while (ss >> w) words.push_back(w);          // split on any run of spaces
    for (int i = (int)words.size() - 1; i >= 0; i--)
        cout << words[i] << (i > 0 ? " " : "\n"); // from the last word to the first
    return 0;
}
