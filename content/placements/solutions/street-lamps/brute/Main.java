import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), g = sc.nextInt();
        long[] p = new long[n];
        for (int i = 0; i < n; i++) p[i] = sc.nextLong();
        Arrays.sort(p);

        // The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
        long[] b = new long[n];
        long lo = Long.MAX_VALUE, hi = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            b[i] = p[i] - (long) i * g;
            lo = Math.min(lo, b[i]);
            hi = Math.max(hi, b[i]);
        }

        // Try every start x between the smallest and largest b.
        long best = Long.MAX_VALUE;
        for (long x = lo; x <= hi; x++) {
            long cost = 0;
            for (int i = 0; i < n; i++) cost += Math.abs(b[i] - x);
            best = Math.min(best, cost);
        }
        System.out.println(best);
    }
}
