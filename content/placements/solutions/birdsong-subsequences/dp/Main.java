import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int m = sc.nextInt();
        int g = sc.nextInt();
        int n = s.length();
        final long MOD = 1000000007L;

        // ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
        long[] ways = new long[n];
        Arrays.fill(ways, 1);
        for (int step = 1; step < m; step++) {
            long[] nxt = new long[n];
            for (int i = 0; i < n; i++) {
                long total = 0;
                for (int p = Math.max(0, i - g - 1); p < i; p++)   // every allowed previous note
                    if (s.charAt(p) != s.charAt(i)) total = (total + ways[p]) % MOD;
                nxt[i] = total;
            }
            ways = nxt;
        }
        long total = 0;
        for (long w : ways) total = (total + w) % MOD;
        System.out.println(total);
    }
}
