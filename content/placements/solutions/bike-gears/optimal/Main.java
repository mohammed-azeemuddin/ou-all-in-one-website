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

        // dp[h] = cheapest cost of the segments so far, finishing the last one in gear h
        long[] dp = new long[G + 1];
        for (int h = 1; h <= G; h++) dp[h] = Math.abs(slope[0] - h) * length[0];
        for (int i = 1; i < n; i++) {
            long[] start = dp.clone();   // start[h] = cheapest way to begin segment i in gear h
            long carry = start[1];       // sweep up: the best start so far, carried one gear higher
            for (int h = 2; h <= G; h++) {
                carry += s;
                if (start[h] < carry) carry = start[h];
                else start[h] = carry;
            }
            carry = start[G];            // sweep down: the same, carried one gear lower
            for (int h = G - 1; h >= 1; h--) {
                carry += s;
                if (start[h] < carry) carry = start[h];
                else start[h] = carry;
            }
            for (int h = 1; h <= G; h++) dp[h] = start[h] + Math.abs(slope[i] - h) * length[i];
        }
        long best = Long.MAX_VALUE;
        for (int h = 1; h <= G; h++) best = Math.min(best, dp[h]);
        System.out.println(best);
    }
}
