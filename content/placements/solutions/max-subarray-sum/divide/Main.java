import java.util.*;

public class Main {
    static long[] a;

    // Largest subarray sum inside a[lo..hi].
    static long bestIn(int lo, int hi) {
        if (lo == hi) return a[lo];
        int mid = (lo + hi) / 2;
        // Best sum that ends exactly at mid (grow to the left).
        long total = 0, leftBest = a[mid];
        for (int i = mid; i >= lo; i--) { total += a[i]; leftBest = Math.max(leftBest, total); }
        // Best sum that starts exactly at mid + 1 (grow to the right).
        total = 0;
        long rightBest = a[mid + 1];
        for (int i = mid + 1; i <= hi; i++) { total += a[i]; rightBest = Math.max(rightBest, total); }
        long crossing = leftBest + rightBest;
        return Math.max(Math.max(bestIn(lo, mid), bestIn(mid + 1, hi)), crossing);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        System.out.println(bestIn(0, n - 1));
    }
}
