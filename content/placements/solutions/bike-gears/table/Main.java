import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), G = sc.nextInt();
        long s = sc.nextLong();
        long[] slope = new long[n], length = new long[n];
        for (int i = 0; i < n; i++) {
            slope[i] = sc.nextLong();
            length[i] = sc.nextLong();
        }

        // dp[i][h] = cheapest cost of segments 0..i, riding segment i in gear h
        long[][] dp = new long[n][G + 1];
        for (int h = 1; h <= G; h++) dp[0][h] = Math.abs(slope[0] - h) * length[0];   // no gear change before it
        for (int i = 1; i < n; i++)
            for (int h = 1; h <= G; h++) {
                long best = Long.MAX_VALUE;
                for (int g = 1; g <= G; g++)             // try every gear for the segment before
                    best = Math.min(best, dp[i - 1][g] + s * Math.abs(g - h));
                dp[i][h] = Math.abs(slope[i] - h) * length[i] + best;
            }
        long best = Long.MAX_VALUE;
        for (int h = 1; h <= G; h++) best = Math.min(best, dp[n - 1][h]);
        System.out.println(best);
    }
}
