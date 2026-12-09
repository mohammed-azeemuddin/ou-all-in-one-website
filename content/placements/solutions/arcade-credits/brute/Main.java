import java.util.*;

public class Main {
    // cr = credits of the players still in, weakest first
    static long cheapest(long[] cr) {
        int m = cr.length;
        if (m == 1) return 0;
        long best = Long.MAX_VALUE;
        for (int i = 0; i < m; i++) {                  // try every pair (i, j), i weaker than j
            for (int j = i + 1; j < m; j++) {
                long extra = (cr[i] == 0 ? 1 : 0) + (cr[j] == 0 ? 1 : 0);   // 0 credits: buy 1
                long[] nxt = new long[m - 1];
                int k = 0;
                for (int p = 0; p < m; p++) {
                    if (p == i) continue;              // the weaker player leaves
                    long c = cr[p];
                    if (p == j) c = Math.max(c - 1, 0);    // the winner spends 1 credit
                    nxt[k++] = c;
                }
                best = Math.min(best, extra + cheapest(nxt));
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[][] players = new long[n][2];
        for (int i = 0; i < n; i++) players[i][0] = sc.nextLong();
        for (int i = 0; i < n; i++) players[i][1] = sc.nextLong();
        Arrays.sort(players, (a, b) -> Long.compare(a[0], b[0]));   // weakest first
        long[] cr = new long[n];
        for (int i = 0; i < n; i++) cr[i] = players[i][1];
        System.out.println(cheapest(cr));
    }
}
