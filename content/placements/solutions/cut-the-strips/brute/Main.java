import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long k = sc.nextLong(), L = sc.nextLong();
        long[] exact = new long[n];      // m pieces for m - 1 cuts if finished
        int e = 0;
        long pool = 0;                   // cuts that give exactly one piece each
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x % L == 0) exact[e++] = x / L;
            else pool += x / L;
        }

        // Try every choice of which exact strips to finish, counting in binary: 0 0 0, 0 0 1, 0 1 0, ...
        int[] chosen = new int[e];
        long best = 0;
        while (true) {
            long cost = 0, total = 0, extra = pool;
            for (int i = 0; i < e; i++) {
                if (chosen[i] == 1) { cost += exact[i] - 1; total += exact[i]; }
                else extra += exact[i] - 1;
            }
            if (cost <= k) best = Math.max(best, total + Math.min(k - cost, extra));
            int i = e - 1;
            while (i >= 0 && chosen[i] == 1) chosen[i--] = 0;
            if (i < 0) break;            // tried every choice
            chosen[i] = 1;
        }
        System.out.println(best);
    }
}
