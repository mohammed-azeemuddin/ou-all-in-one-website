#include <bits/stdc++.h>
using namespace std;

int main() {
    string line, w, answer;
    getline(cin, line);
    stringstream ss(line);
    while (ss >> w)
        answer = answer.empty() ? w : w + " " + answer;   // put the new word in front
    cout << answer << "\n";
    return 0;
}
