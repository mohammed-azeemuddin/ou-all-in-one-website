import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long k = sc.nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        // Try every allowed x and add up the XORs (the sum needs 64 bits).
        long best = 0;
        for (long x = 0; x <= k; x++) {
            long total = 0;
            for (long v : a) total += x ^ v;
            best = Math.max(best, total);
        }
        System.out.println(best);
    }
}
