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
            long q = l / s;                                    // full buckets that fit inside l
            long best = l * a;                                 // only single litres
            best = Math.min(best, q * b + (l - q * s) * a);    // q buckets + the rest in litres
            best = Math.min(best, (q + 1) * b);                // one extra bucket covers the rest
            total += best;
        }
        System.out.println(total);
    }
}
