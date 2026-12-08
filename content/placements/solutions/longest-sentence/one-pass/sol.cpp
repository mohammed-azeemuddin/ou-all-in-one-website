#include <bits/stdc++.h>
using namespace std;

int main() {
    string paragraph;
    getline(cin, paragraph);
    int best = 0, words = 0;   // words in the current sentence
    bool inWord = false;       // are we in the middle of a word?
    for (char c : paragraph) {
        if (c == '.' || c == '?' || c == '!') {
            best = max(best, words);   // the sentence ends here
            words = 0;
            inWord = false;
        } else if (isspace((unsigned char)c)) {
            inWord = false;
        } else if (!inWord) {
            words++;                   // a new word starts
            inWord = true;
        }
    }
    best = max(best, words);           // a last sentence with no full stop
    cout << best << endl;
    return 0;
}
