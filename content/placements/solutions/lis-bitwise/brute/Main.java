import java.util.*;

public class Main {
    static int n;
    static long[] a;

    // x is the last number taken, y is the next one.
    static boolean fits(long x, long y) {
        return x < y && (x & y) * 2 < (x | y);
    }

    // Longest chain we can still build from position i, when a[last] was taken last (-1 = nothing yet).
    static int longest(int i, int last) {
        if (i == n) return 0;
        int best = longest(i + 1, last);                     // skip a[i]
        if (last == -1 || fits(a[last], a[i]))
            best = Math.max(best, 1 + longest(i + 1, i));    // take a[i]
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        System.out.println(longest(0, -1));
    }
}
