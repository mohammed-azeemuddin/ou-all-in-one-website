import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] liters = new long[n];
        for (int i = 0; i < n; i++) liters[i] = sc.nextLong();
        long s = sc.nextLong(), a = sc.nextLong(), b = sc.nextLong();

        long total = 0;
        for (long l : liters) {
            long best = l * a;
            // try every number of buckets k, up to just enough buckets to cover l alone
            for (long k = 0; k <= (l + s - 1) / s; k++) {
                long cost = k * b + Math.max(0, l - k * s) * a;
                best = Math.min(best, cost);
            }
            total += best;
        }
        System.out.println(total);
    }
}
