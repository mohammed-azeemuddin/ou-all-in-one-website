import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int m = sc.nextInt(), k = sc.nextInt();
        long[] p = new long[m + 2];
        for (int i = 1; i <= m; i++) p[i] = sc.nextLong();
        if (k >= m) {
            System.out.println(n);   // cancel everything
            return;
        }
        // Sort the days and add walls at day 0 and day n + 1.
        p[0] = 0;
        p[m + 1] = n + 1;
        Arrays.sort(p, 1, m + 1);

        long best = 0;
        for (int i = 0; i + k + 1 < m + 2; i++)
            // Cancel the k appointments between p[i] and p[i + k + 1].
            best = Math.max(best, p[i + k + 1] - p[i] - 1);
        System.out.println(best);
    }
}
