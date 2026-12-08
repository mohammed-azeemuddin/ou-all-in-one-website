import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), k = sc.nextInt(), r = sc.nextInt();
        long[] cards = new long[n];
        for (int i = 0; i < n; i++) cards[i] = sc.nextLong();

        long[] pre = new long[n + 1];                 // pre[i] = sum of the first i cards
        for (int i = 1; i <= n; i++) pre[i] = pre[i - 1] + cards[i - 1];

        long best = Long.MIN_VALUE;
        for (int right = 0; right <= Math.min(r, k); right++) {   // try every count of cards taken from the right
            int left = k - right;
            long total = pre[left] + (pre[n] - pre[n - right]);
            best = Math.max(best, total);
        }
        System.out.println(best);
    }
}
