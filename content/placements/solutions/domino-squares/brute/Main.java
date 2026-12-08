import java.util.*;

public class Main {
    static int n;

    static boolean valid(int[] outs) {
        // Build the tiling column by column from the chosen outs and check every rule.
        int cov = 0, sq = 0;
        for (int col = 0; col < n; col++) {
            int out = outs[col];
            if ((out & cov) != 0) return false;            // that cell is already covered
            if (out != 0 && col == n - 1) return false;    // a domino cannot stick out of the board
            int rest = 3 & ~cov & ~out;                    // cells still empty in this column
            if (rest == 3) sq = 0;                         // both empty: one vertical domino
            else if ((rest & sq) != 0) return false;       // a square beside a square on the left
            else sq = rest;
            cov = out;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        final long MOD = 1000000007L;
        // outs[col] = rows where a horizontal domino starts in column col (0 to 3).
        // Count up like an odometer through all 4^N choices.
        int[] outs = new int[n];
        long ways = 0;
        while (true) {
            if (valid(outs)) ways = (ways + 1) % MOD;
            int i = n - 1;
            while (i >= 0 && outs[i] == 3) outs[i--] = 0;
            if (i < 0) break;                              // tried every choice
            outs[i]++;
        }
        System.out.println(ways);
    }
}
