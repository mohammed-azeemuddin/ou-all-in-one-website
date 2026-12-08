import java.util.*;

public class Main {
    // Number of widths that are at most limit (like bisect_right / upper_bound).
    static int upperBound(long[] widths, long limit) {
        int lo = 0, hi = widths.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (widths[mid] <= limit) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long L = sc.nextLong();
        long[] s = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) s[i] = sc.nextLong();
        for (int i = 0; i < n; i++) w[i] = sc.nextLong();

        // Sort photos by width, narrowest first.
        long[][] photos = new long[n][2];   // {width, score}
        for (int i = 0; i < n; i++) {
            photos[i][0] = w[i];
            photos[i][1] = s[i];
        }
        Arrays.sort(photos, (a, b) -> Long.compare(a[0], b[0]));
        long[] widths = new long[n];
        for (int i = 0; i < n; i++) widths[i] = photos[i][0];

        long best = -1;
        long[] pre = new long[n];    // pre[j] = best score among photos 0..j
        for (int j = 0; j < n; j++) {
            long wj = photos[j][0], sj = photos[j][1];
            // Partners are earlier photos with width at most L - wj.
            int k = Math.min(j, upperBound(widths, L - wj));
            if (k > 0) best = Math.max(best, pre[k - 1] + sj);
            pre[j] = (j > 0) ? Math.max(pre[j - 1], sj) : sj;
        }
        System.out.println(best);
    }
}
