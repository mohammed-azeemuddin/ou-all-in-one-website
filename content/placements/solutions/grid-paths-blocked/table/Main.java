import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        final long MOD = 1000000007L;
        int R = sc.nextInt();
        int C = sc.nextInt();
        String[] grid = new String[R];
        for (int i = 0; i < R; i++) grid[i] = sc.next();

        // w[r][c] = paths to cell (r, c), 1-based; row 0 and column 0 are zeros so edges need no special case.
        long[][] w = new long[R + 1][C + 1];
        for (int r = 1; r <= R; r++) {
            for (int c = 1; c <= C; c++) {
                if (grid[r - 1].charAt(c - 1) == '#') continue;   // blocked: stays 0
                if (r == 1 && c == 1) w[r][c] = 1;                // the start
                else w[r][c] = (w[r - 1][c] + w[r][c - 1] + w[r - 1][c - 1]) % MOD;
            }
        }
        System.out.println(w[R][C]);
    }
}
