import java.util.*;

public class Main {
    static final long UNKNOWN = Long.MIN_VALUE;
    static int n, k;
    static int[] price;
    static long[][][] memo;   // memo[i][j][holding]

    // Most extra money from day i on, with j trades left (a trade is counted when we buy).
    static long best(int i, int j, int holding) {
        if (i == n || (j == 0 && holding == 0)) return 0;
        if (memo[i][j][holding] != UNKNOWN) return memo[i][j][holding];
        long wait = best(i + 1, j, holding);
        long act;
        if (holding == 1) act = price[i] + best(i + 1, j, 0);   // sell today
        else act = -price[i] + best(i + 1, j - 1, 1);           // buy today
        return memo[i][j][holding] = Math.max(wait, act);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        price = new int[n];
        for (int i = 0; i < n; i++) price[i] = sc.nextInt();
        memo = new long[n][k + 1][2];
        for (long[][] a : memo) for (long[] b : a) Arrays.fill(b, UNKNOWN);
        System.out.println(best(0, k, 0));
    }
}
