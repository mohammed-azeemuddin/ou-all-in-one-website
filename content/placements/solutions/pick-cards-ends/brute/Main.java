import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), k = sc.nextInt(), r = sc.nextInt();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) cards[i] = sc.nextLong();

        long best = Long.MIN_VALUE;
        for (int right = 0; right <= Math.min(r, k); right++) {   // cards taken from the right
            int left = k - right;                                 // the rest come from the left
            long total = 0;
            for (int i = 0; i < left; i++) total += cards[i];         // add them up one by one
            for (int i = n - right; i < n; i++) total += cards[i];
            best = Math.max(best, total);
        }
        System.out.println(best);
    }
}
