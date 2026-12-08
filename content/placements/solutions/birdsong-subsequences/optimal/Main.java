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
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = s.charAt(i) - 'a';

        // ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
        long[] ways = new long[n];
        Arrays.fill(ways, 1);
        for (int step = 1; step < m; step++) {
            long[] nxt = new long[n];
            long window = 0;                   // sum of ways[p] for p in the allowed window
            long[] letter = new long[26];      // the same sum, split by the letter at p
            for (int i = 0; i < n; i++) {
                if (i >= 1) {                  // note i - 1 enters the window
                    window = (window + ways[i - 1]) % MOD;
                    letter[c[i - 1]] = (letter[c[i - 1]] + ways[i - 1]) % MOD;
                }
                int out = i - g - 2;           // this note is now too far back
                if (out >= 0) {
                    window = (window - ways[out] + MOD) % MOD;
                    letter[c[out]] = (letter[c[out]] - ways[out] + MOD) % MOD;
                }
                nxt[i] = (window - letter[c[i]] + MOD) % MOD;   // skip notes with the same letter
            }
            ways = nxt;
        }
        long total = 0;
        for (long w : ways) total = (total + w) % MOD;
        System.out.println(total);
    }
}
