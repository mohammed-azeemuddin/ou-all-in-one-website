#include <bits/stdc++.h>
using namespace std;

int countWords(const string& sentence) {
    stringstream ss(sentence);
    string word;
    int words = 0;
    while (ss >> word) words++;
    return words;
}

int main() {
    string paragraph;
    getline(cin, paragraph);
    // Cut at every . ? or ! to get the sentences, then count the words in each.
    vector<string> sentences;
    string current;
    for (char c : paragraph) {
        if (c == '.' || c == '?' || c == '!') { sentences.push_back(current); current = ""; }
        else current += c;
    }
    sentences.push_back(current);
    int best = 0;
    for (const string& s : sentences) best = max(best, countWords(s));
    cout << best << endl;
    return 0;
}
