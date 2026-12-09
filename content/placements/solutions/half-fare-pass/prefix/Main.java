import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long m = sc.nextLong(), h = sc.nextLong(), c = sc.nextLong();
        long[] pay = new long[n], fare = new long[n];
        for (int i = 0; i < n; i++) pay[i] = sc.nextLong();
        for (int i = 0; i < n; i++) fare[i] = sc.nextLong();

        // full[i] = money after i days with no pass; half[i] = the same if every fare were halved.
        long[] full = new long[n + 1], half = new long[n + 1];
        full[0] = half[0] = m;
        for (int i = 0; i < n; i++) {
            full[i + 1] = full[i] + pay[i] - h - fare[i];
            half[i + 1] = half[i] + pay[i] - h - (fare[i] + 1) / 2;
        }

        // ok[i] = money was never negative during the first i days without the pass.
        boolean[] ok = new boolean[n + 1];
        ok[0] = m >= 0;
        for (int i = 1; i <= n; i++) ok[i] = ok[i - 1] && full[i] >= 0;

        // lowest[d] = the smallest half[j] for j >= d (a suffix minimum).
        long INF = Long.MAX_VALUE / 4;
        long[] lowest = new long[n + 2];
        Arrays.fill(lowest, INF);
        for (int d = n; d >= 1; d--) lowest[d] = Math.min(lowest[d + 1], half[d]);

        long best = ok[n] ? full[n] : -1;  // never buying
        for (int d = 1; d <= n; d++) {     // buy on day d (1-based)
            if (!ok[d - 1]) break;
            long shift = full[d - 1] - c - half[d - 1];
            if (lowest[d] + shift >= 0) best = Math.max(best, shift + half[n]);
        }
        System.out.println(best);
    }
}
