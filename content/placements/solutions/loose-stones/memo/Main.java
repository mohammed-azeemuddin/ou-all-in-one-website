import java.util.*;

public class Main {
    static int n;
    static String s;
    static long x, y;
    static long[] memo;              // memo[pos] = answer for pos, once we know it

    static long minCost(int pos) {
        if (pos == n + 1) return 0;
        if (memo[pos] != -1) return memo[pos];                   // already solved
        long best = Long.MAX_VALUE;
        for (int step = 1; step <= 2; step++) {
            long price = (step == 1) ? x : y;
            int land = pos + step;
            if (land > n + 1) continue;                          // cannot jump past the far bank
            if (land <= n && s.charAt(land - 1) == '1') land--;  // loose stone: slip back one place
            if (land <= pos) continue;                           // went nowhere
            best = Math.min(best, price + minCost(land));
        }
        return memo[pos] = best;                                 // write it down
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        s = sc.next();
        x = sc.nextLong();
        y = sc.nextLong();
        memo = new long[n + 2];
        Arrays.fill(memo, -1);
        System.out.println(minCost(0));
    }
}
