import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        final long MOD = 1000000007L;

        // dp[cov][sq]: ways to fill the columns so far, where
        //   cov = rows of the current column already covered by a horizontal domino (bit 0 = top, bit 1 = bottom)
        //   sq  = rows of the previous column that hold a 1 x 1 square
        long[][] dp = new long[4][4];
        dp[0][0] = 1;

        for (int col = 0; col < n; col++) {
            long[][] nd = new long[4][4];
            for (int cov = 0; cov < 4; cov++)
                for (int sq = 0; sq < 4; sq++) {
                    long w = dp[cov][sq];
                    if (w == 0) continue;
                    for (int out = 0; out < 4; out++) {      // rows that start a horizontal domino here
                        if ((out & cov) != 0) continue;      // that cell is already covered
                        if (out != 0 && col == n - 1) continue;  // a domino cannot stick out of the board
                        int rest = 3 & ~cov & ~out;          // cells still empty in this column
                        if (rest == 3)                       // both empty: one vertical domino (two squares would touch)
                            nd[out][0] = (nd[out][0] + w) % MOD;
                        else if ((rest & sq) == 0)           // fill with squares, none beside a square on the left
                            nd[out][rest] = (nd[out][rest] + w) % MOD;
                    }
                }
            dp = nd;
        }

        long ans = 0;
        for (int sq = 0; sq < 4; sq++) ans = (ans + dp[0][sq]) % MOD;
        System.out.println(ans);
    }
}
