import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int R, C;
    static String[] grid;
    static long[][] memo;   // -1 means not worked out yet

    // Paths from the top-left cell to (r, c).
    static long ways(int r, int c) {
        if (r < 0 || c < 0 || grid[r].charAt(c) == '#') return 0;
        if (r == 0 && c == 0) return 1;
        if (memo[r][c] == -1)
            // The last step came from above, from the left, or diagonally from up-left.
            memo[r][c] = (ways(r - 1, c) + ways(r, c - 1) + ways(r - 1, c - 1)) % MOD;
        return memo[r][c];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        R = sc.nextInt();
        C = sc.nextInt();
        grid = new String[R];
        for (int i = 0; i < R; i++) grid[i] = sc.next();
        memo = new long[R][C];
        for (long[] row : memo) Arrays.fill(row, -1);
        System.out.println(ways(R - 1, C - 1));
    }
}
