import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int m = sc.nextInt(), k = sc.nextInt();
        // Sort the days and add walls at day 0 and day n + 1.
        long[] p = new long[m + 2];
        p[0] = 0;
        for (int i = 1; i <= m; i++) p[i] = sc.nextLong();
        p[m + 1] = n + 1;
        Arrays.sort(p, 1, m + 1);

        long best = 0;
        int size = m + 2;
        for (int i = 0; i < size; i++)
            for (int j = i + 1; j < size; j++)
                // Everything strictly between p[i] and p[j] must be cancelled.
                if (j - i - 1 <= k) best = Math.max(best, p[j] - p[i] - 1);
        System.out.println(best);
    }
}
