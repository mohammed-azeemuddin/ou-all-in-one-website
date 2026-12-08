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

        // dist[r][c] = fewest jumps to reach stone (r, c), -1 if not reached yet
        int[][] dist = new int[n][n];
        for (int[] row : dist) Arrays.fill(row, -1);
        ArrayDeque<int[]> q = new ArrayDeque<>();
        for (int c = 0; c < n; c++) {          // every top-row stone is a start
            dist[0][c] = 0;
            q.add(new int[]{0, c});
        }
        int[] dr = {1, -1, 0, 0}, dc = {0, 0, 1, -1};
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

        int best = -1;
        for (int c = 0; c < n; c++)
            if (dist[n - 1][c] != -1 && (best == -1 || dist[n - 1][c] < best)) best = dist[n - 1][c];
        System.out.println(best);
    }
}
