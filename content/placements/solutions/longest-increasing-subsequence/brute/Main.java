import java.util.*;

public class Main {
    static int n;
    static long[] a;

    // longest increasing subsequence from position i on; lastIdx = index of the last number taken (-1 = none)
    static int best(int i, int lastIdx) {
        if (i == n) return 0;
        int result = best(i + 1, lastIdx);                         // skip a[i]
        if (lastIdx == -1 || a[i] > a[lastIdx])
            result = Math.max(result, 1 + best(i + 1, i));         // take a[i]
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        System.out.println(best(0, -1));
    }
}
