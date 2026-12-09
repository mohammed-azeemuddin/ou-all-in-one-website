import java.util.*;

public class Main {
    static final long INF = Long.MAX_VALUE / 4;
    static int n, a, b;
    static long p;
    static int[] c;

    // cheapest way to cut the beads from pos to the end
    static long cut(int pos) {
        if (pos == n) return 0;
        long best = INF;
        for (int len = a; len <= b && pos + len <= n; len++) {
            int[] cnt = new int[32];
            for (int i = pos; i < pos + len; i++) cnt[c[i]]++;
            boolean balanced = true;
            for (int x = 0; x < 32; x++) if (cnt[x] % 2 != 0) balanced = false;
            long rest = cut(pos + len);
            if (rest < INF) best = Math.min(best, rest + (balanced ? 1 : p));
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        a = sc.nextInt();
        b = sc.nextInt();
        p = sc.nextLong();
        c = new int[n];
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        long ans = cut(0);
        System.out.println(ans < INF ? ans : -1);
    }
}
