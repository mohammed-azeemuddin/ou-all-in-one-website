import java.util.*;

public class Main {
    static final int INF = 1000000000;
    static int[] coins;
    static int[] memo;                       // memo[x] = fewest(x), or -1 if not solved yet

    // fewest coins that make exactly x (INF if it cannot be made)
    static int fewest(int x) {
        if (x == 0) return 0;
        if (memo[x] != -1) return memo[x];   // already solved
        int best = INF;
        for (int v : coins)                  // try every coin as the last one
            if (v <= x) {
                int sub = fewest(x - v);
                if (sub != INF) best = Math.min(best, sub + 1);
            }
        return memo[x] = best;               // write it down
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        int amount = sc.nextInt();
        memo = new int[amount + 1];
        Arrays.fill(memo, -1);
        int ans = fewest(amount);
        System.out.println(ans == INF ? -1 : ans);
    }
}
