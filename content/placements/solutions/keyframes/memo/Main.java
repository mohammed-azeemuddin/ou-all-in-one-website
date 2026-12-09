import java.util.*;

public class Main {
    static final long INF = Long.MAX_VALUE / 4;
    static int n, k;
    static long[] b;
    static long[][] cost, memo;          // memo[used][j], -1 = not solved yet

    // cheapest cover of the first j frames with exactly `used` keyframes
    static long f(int used, int j) {
        if (used == 0) return j == 0 ? 0 : INF;
        if (j < used) return INF;
        if (memo[used][j] != -1) return memo[used][j];
        long best = INF;
        for (int i = used - 1; i < j; i++)   // the last segment starts at frame i
            best = Math.min(best, f(used - 1, i) + cost[i][j]);
        return memo[used][j] = best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        b = new long[n];
        for (int i = 0; i < n; i++) b[i] = sc.nextLong();
        // cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
        cost = new long[n + 1][n + 1];
        for (int i = 0; i < n; i++) {
            long s = 0;
            for (int j = i + 1; j <= n; j++) {
                s += Math.abs(b[j - 1] - b[i]);
                cost[i][j] = s;
            }
        }
        memo = new long[k + 1][n + 1];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(f(k, n));
    }
}
