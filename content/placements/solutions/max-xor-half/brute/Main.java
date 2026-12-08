import java.util.*;

public class Main {
    static int n, half;
    static int[] a;

    // Largest XOR we can finish with, deciding numbers i, i+1, ... with `taken` already chosen.
    static int bestFrom(int i, int taken, int x) {
        if (i == n) return x;
        int best = bestFrom(i + 1, taken, x);                               // skip a[i]
        if (taken < half) best = Math.max(best, bestFrom(i + 1, taken + 1, x ^ a[i]));  // take a[i]
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        half = n / 2;
        System.out.println(bestFrom(0, 0, 0));
    }
}
