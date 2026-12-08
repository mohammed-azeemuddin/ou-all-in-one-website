import java.util.*;

public class Main {
    static int n;
    static long[] h;

    static boolean enough(int t) {
        // In t days a segment can drop by anything from 0 to 2^t - 1.
        long cap = (1L << t) - 1;
        long cur = h[0];                          // keep the first segment as it is
        for (int i = 1; i < n; i++) {
            long nw = Math.min(h[i], cur - 1);    // as high as possible, but below the previous one
            if (h[i] - nw > cap) return false;
            cur = nw;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();
        int days = 0;
        while (!enough(days)) days++;
        System.out.println(days);
    }
}
