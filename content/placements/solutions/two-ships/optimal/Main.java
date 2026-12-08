import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        final long MOD = 1000000007L;
        int n = sc.nextInt();
        int[] w = new int[n];
        int tot = 0;
        for (int i = 0; i < n; i++) {
            w[i] = sc.nextInt();
            tot += w[i];
        }
        int ca = sc.nextInt(), cb = sc.nextInt(), d = sc.nextInt();

        // ways[a] = number of ways to load the containers seen so far with ship A carrying a.
        int top = Math.min(ca, tot);
        long[] ways = new long[top + 1];
        ways[0] = 1;
        for (int x : w) {
            // Go from high to low so each container is used only once.
            for (int a = top; a >= x; a--)
                ways[a] = (ways[a] + ways[a - x]) % MOD;   // put x on ship A
            // leaving ways[a] as it was means x goes on ship B
        }

        // Ship B carries tot - a. Check B's capacity and the difference.
        long ans = 0;
        for (int a = 0; a <= top; a++) {
            int b = tot - a;
            if (b <= cb && Math.abs(a - b) < d) ans = (ans + ways[a]) % MOD;
        }
        System.out.println(ans);
    }
}
