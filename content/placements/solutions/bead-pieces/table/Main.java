import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), a = sc.nextInt(), b = sc.nextInt();
        long p = sc.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        long INF = Long.MAX_VALUE / 4;
        // mask[j]: bit x is set if colour x appeared an odd number of times in the first j beads
        int[] mask = new int[n + 1];
        for (int i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

        long[] dp = new long[n + 1];       // dp[j] = cheapest way to cut the first j beads
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int j = a; j <= n; j++) {
            long best = INF;
            for (int len = a; len <= b && len <= j; len++) {
                long prev = dp[j - len];
                if (prev >= INF) continue;
                // equal masks at both ends = balanced piece
                best = Math.min(best, prev + (mask[j] == mask[j - len] ? 1 : p));
            }
            dp[j] = best;
        }
        System.out.println(dp[n] < INF ? dp[n] : -1);
    }
}
