#include <bits/stdc++.h>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<vector<long long>> height(n, vector<long long>(n)), colour(n, vector<long long>(n));
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) cin >> height[r][c];
    for (int r = 0; r < n; r++)
        for (int c = 0; c < n; c++) cin >> colour[r][c];

    // dist[r][c] = fewest jumps to reach stone (r, c), -1 if not reached yet
    vector<vector<int>> dist(n, vector<int>(n, -1));
    queue<pair<int, int>> q;
    for (int c = 0; c < n; c++) {          // every top-row stone is a start
        dist[0][c] = 0;
        q.push({0, c});
    }
    int dr[4] = {1, -1, 0, 0}, dc[4] = {0, 0, 1, -1};
    while (!q.empty()) {
        auto [r, c] = q.front();
        q.pop();
        for (int d = 0; d < 4; d++) {
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= n || nc < 0 || nc >= n || dist[nr][nc] != -1) continue;
            // jump only onto a strictly lower stone of a different colour
            if (height[nr][nc] < height[r][c] && colour[nr][nc] != colour[r][c]) {
                dist[nr][nc] = dist[r][c] + 1;
                q.push({nr, nc});
            }
        }
    }

    int best = -1;
    for (int c = 0; c < n; c++)
        if (dist[n - 1][c] != -1 && (best == -1 || dist[n - 1][c] < best)) best = dist[n - 1][c];
    cout << best << "\n";
    return 0;
}
