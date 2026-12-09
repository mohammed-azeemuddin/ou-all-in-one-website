import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), k = sc.nextInt();
        long[] b = new long[n];
        for (int i = 0; i < n; i++) b[i] = sc.nextLong();
        long INF = Long.MAX_VALUE / 4;
        // cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
        long[][] cost = new long[n + 1][n + 1];
        for (int i = 0; i < n; i++) {
            long s = 0;
            for (int j = i + 1; j <= n; j++) {
                s += Math.abs(b[j - 1] - b[i]);
                cost[i][j] = s;
            }
        }
        // dp[a][j] = cheapest cover of the first j frames with exactly a keyframes
        long[][] dp = new long[k + 1][n + 1];
        for (long[] row : dp) Arrays.fill(row, INF);
        dp[0][0] = 0;
        for (int a = 1; a <= k; a++)
            for (int j = a; j <= n; j++)
                for (int i = a - 1; i < j; i++)
                    dp[a][j] = Math.min(dp[a][j], dp[a - 1][i] + cost[i][j]);
        System.out.println(dp[k][n]);
    }
}
