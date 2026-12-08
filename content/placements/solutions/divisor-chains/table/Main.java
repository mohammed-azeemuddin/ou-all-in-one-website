import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        final long MOD = 1000000007L;
        long[] ways = new long[n + 1];          // ways[v]: arrays of length 1 ending in v
        Arrays.fill(ways, 1);
        ways[0] = 0;
        for (int step = 1; step < k; step++) {  // add one more element, k - 1 times
            long[] next = new long[n + 1];
            for (int v = 1; v <= n; v++) {
                if (ways[v] == 0) continue;
                for (int m = v; m <= n; m += v)  // an array ending in v can continue with any multiple
                    next[m] = (next[m] + ways[v]) % MOD;
            }
            ways = next;
        }
        long answer = 0;
        for (int v = 1; v <= n; v++) answer = (answer + ways[v]) % MOD;
        System.out.println(answer);
    }
}
