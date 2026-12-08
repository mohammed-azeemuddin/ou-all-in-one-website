import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next(), b = sc.next();
        int n = a.length(), m = b.length();
        // dp[i][j] = LCS of the first i characters of a and the first j characters of b
        int[][] dp = new int[n + 1][m + 1];
        for (int i = 1; i <= n; i++)
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) dp[i][j] = dp[i - 1][j - 1] + 1;   // match: extend
                else dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);                    // drop a character
            }
        System.out.println(dp[n][m]);
    }
}
