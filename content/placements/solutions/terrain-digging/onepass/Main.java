import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();

        // Lower each segment only as much as needed and remember the largest drop.
        long need = 0, cur = h[0];
        for (int i = 1; i < n; i++) {
            long nw = Math.min(h[i], cur - 1);   // as high as possible, but below the previous one
            need = Math.max(need, h[i] - nw);
            cur = nw;
        }

        // T days can make any drop from 0 to 2^T - 1.
        int days = 0;
        while ((1L << days) - 1 < need) days++;
        System.out.println(days);
    }
}
