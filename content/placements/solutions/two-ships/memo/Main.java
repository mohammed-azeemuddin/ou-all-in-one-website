import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int n, ca, cb, d;
    static int[] w, pre;
    static int[][] memo;     // memo[i][a] = answer of go(i, a), or -1

    static long go(int i, int a) {
        // Containers 0..i-1 are loaded: ship A has a, ship B has the rest.
        int b = pre[i] - a;
        if (a > ca || b > cb) return 0;      // loads only grow, so this can never be fixed
        if (i == n) return Math.abs(a - b) < d ? 1 : 0;
        if (memo[i][a] == -1)
            // Container i goes on ship A, or on ship B.
            memo[i][a] = (int) ((go(i + 1, a + w[i]) + go(i + 1, a)) % MOD);
        return memo[i][a];
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        w = new int[n];
        pre = new int[n + 1];
        for (int i = 0; i < n; i++) {
            w[i] = sc.nextInt();
            pre[i + 1] = pre[i] + w[i];
        }
        ca = sc.nextInt();
        cb = sc.nextInt();
        d = sc.nextInt();
        memo = new int[n + 1][Math.min(ca, pre[n]) + 1];   // a never passes CA or tot
        for (int[] row : memo) Arrays.fill(row, -1);
        System.out.println(go(0, 0));
    }
}
