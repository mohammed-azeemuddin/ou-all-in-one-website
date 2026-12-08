import java.util.*;

public class Main {
    static String a, b;
    static int[][] memo;                      // memo[i][j] = lcs(i, j), or -1 if not solved yet

    // LCS of a[i..] and b[j..]
    static int lcs(int i, int j) {
        if (i == a.length() || j == b.length()) return 0;    // one string is used up
        if (memo[i][j] != -1) return memo[i][j];             // already solved
        int ans;
        if (a.charAt(i) == b.charAt(j)) ans = 1 + lcs(i + 1, j + 1);   // take this matching character
        else ans = Math.max(lcs(i + 1, j), lcs(i, j + 1));
        return memo[i][j] = ans;                             // write it down
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        a = sc.next();
        b = sc.next();
        memo = new int[a.length()][b.length()];
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(lcs(0, 0));
    }
}
