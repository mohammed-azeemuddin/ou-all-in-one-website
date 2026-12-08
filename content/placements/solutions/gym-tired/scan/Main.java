import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long e = sc.nextLong();
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        boolean[] used = new boolean[n];
        int count = 0;
        for (int round = 0; round < n; round++) {
            // Find the most draining exercise we have not done yet.
            int best = -1;
            for (int i = 0; i < n; i++)
                if (!used[i] && (best == -1 || a[i] > a[best])) best = i;
            used[best] = true;
            // Do it up to twice, stopping as soon as we are tired.
            for (int t = 0; t < 2; t++) {
                e -= a[best];
                count++;
                if (e <= 0) { System.out.println(count); return; }
            }
        }
        System.out.println(-1);    // every exercise twice was not enough
    }
}
