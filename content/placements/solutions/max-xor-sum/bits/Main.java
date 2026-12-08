import java.util.*;

public class Main {
    static final int B = 30;            // every value is at most 10^9 < 2^30
    static long n;
    static long[] ones = new long[B];   // ones[b] = how many A values have a 1 in bit b

    static long xorSum(long x) {
        // Bit b of x decides which values give a 1 in that bit of the XOR.
        long total = 0;
        for (int b = 0; b < B; b++) {
            long count = ((x >> b) & 1) == 1 ? n - ones[b] : ones[b];
            total += count << b;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        long k = sc.nextLong();
        for (int i = 0; i < n; i++) {
            long v = sc.nextLong();
            for (int b = 0; b < B; b++) ones[b] += (v >> b) & 1;
        }

        // Best choice with no limit: set a bit when most values have a 0 there.
        long unlimited = 0;
        for (int b = 0; b < B; b++)
            if (n - ones[b] > ones[b]) unlimited |= 1L << b;

        // Candidates: K itself, or K's higher bits, a 0 where K has a 1, and the unlimited choice below.
        long best = xorSum(k);
        for (int i = 0; i < B; i++) {
            if (((k >> i) & 1) == 1) {
                long x = ((k >> (i + 1)) << (i + 1)) | (unlimited & ((1L << i) - 1));
                best = Math.max(best, xorSum(x));
            }
        }
        System.out.println(best);
    }
}
