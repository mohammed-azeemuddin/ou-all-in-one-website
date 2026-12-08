import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        int amount = sc.nextInt();
        final int INF = 1000000000;            // means "cannot be made"
        int[] dp = new int[amount + 1];        // dp[x] = fewest coins that make exactly x
        Arrays.fill(dp, INF);
        dp[0] = 0;
        for (int x = 1; x <= amount; x++)
            for (int v : coins)
                if (v <= x && dp[x - v] + 1 < dp[x])
                    dp[x] = dp[x - v] + 1;     // make x - v, then add one coin v
        System.out.println(dp[amount] < INF ? dp[amount] : -1);
    }
}
