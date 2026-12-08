import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), k = sc.nextInt(), r = sc.nextInt();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) cards[i] = sc.nextLong();

        long total = 0;
        for (int i = 0; i < k; i++) total += cards[i];          // start: all k cards from the left
        long best = total;
        for (int right = 1; right <= Math.min(r, k); right++) {
            total += cards[n - right] - cards[k - right];       // swap one left card for one right card
            best = Math.max(best, total);
        }
        System.out.println(best);
    }
}
