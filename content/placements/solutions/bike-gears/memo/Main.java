import java.util.*;

public class Main {
    static int n, G;
    static long s;
    static long[] slope, length;
    static long[][] memo;            // memo[i][h] = cost(i, h), or -1 if not solved yet

    // cheapest cost of segments 0..i, riding segment i in gear h
    static long cost(int i, int h) {
        if (memo[i][h] != -1) return memo[i][h];          // already solved
        long ride = Math.abs(slope[i] - h) * length[i];
        if (i == 0) return ride;                            // no gear change before it
        long best = Long.MAX_VALUE;
        for (int g = 1; g <= G; g++)                        // try every gear for the segment before
            best = Math.min(best, cost(i - 1, g) + s * Math.abs(g - h));
        return memo[i][h] = ride + best;                    // write it down
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        G = sc.nextInt();
        s = sc.nextLong();
        slope = new long[n];
        length = new long[n];
        for (int i = 0; i < n; i++) {
            slope[i] = sc.nextLong();
            length[i] = sc.nextLong();
        }
        memo = new long[n][G + 1];
        for (long[] row : memo) Arrays.fill(row, -1);
        long best = Long.MAX_VALUE;
        for (int h = 1; h <= G; h++) best = Math.min(best, cost(n - 1, h));
        System.out.println(best);
    }
}
