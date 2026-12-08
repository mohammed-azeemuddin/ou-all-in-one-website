import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[][] height = new int[n][n], colour = new int[n][n];
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) height[r][c] = sc.nextInt();
        for (int r = 0; r < n; r++)
            for (int c = 0; c < n; c++) colour[r][c] = sc.nextInt();

        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
        int best = -1;
        for (int start = 0; start < n; start++) {      // try every top-row stone on its own
            // dist[r][c] = fewest jumps from (0, start) to (r, c), -1 if not reached
            int[][] dist = new int[n][n];
            for (int[] row : dist) Arrays.fill(row, -1);
            dist[0][start] = 0;
            ArrayDeque<int[]> q = new ArrayDeque<>();
            q.add(new int[]{0, start});
            while (!q.isEmpty()) {
                int[] cur = q.poll();
                int r = cur[0], c = cur[1];
                for (int d = 0; d < 4; d++) {
                    int nr = r + dr[d], nc = c + dc[d];
                    if (nr < 0 || nr >= n || nc < 0 || nc >= n || dist[nr][nc] != -1) continue;
                    // jump only onto a strictly lower stone of a different colour
                    if (height[nr][nc] < height[r][c] && colour[nr][nc] != colour[r][c]) {
                        dist[nr][nc] = dist[r][c] + 1;
                        q.add(new int[]{nr, nc});
                    }
                }
            }
            for (int c = 0; c < n; c++)                // keep the best bottom-row distance over all starts
                if (dist[n - 1][c] != -1 && (best == -1 || dist[n - 1][c] < best)) best = dist[n - 1][c];
        }
        System.out.println(best);
    }
}
