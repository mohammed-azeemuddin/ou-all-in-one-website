import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[][] jobs = new long[n][3];   // (end, start, profit), sorted by end
        for (int i = 0; i < n; i++) {
            jobs[i][1] = sc.nextLong();
            jobs[i][0] = sc.nextLong();
            jobs[i][2] = sc.nextLong();
        }
        Arrays.sort(jobs, (a, b) -> Long.compare(a[0], b[0]));

        // best[i] = largest profit using only the first i jobs.
        long[] best = new long[n + 1];
        for (int i = 1; i <= n; i++) {
            long start = jobs[i - 1][1], profit = jobs[i - 1][2];
            int j = i - 1;
            while (j > 0 && jobs[j - 1][0] > start) j--;        // walk back past jobs that end after this one starts
            best[i] = Math.max(best[i - 1], profit + best[j]);  // skip it, or take it after the first j jobs
        }
        System.out.println(best[n]);
    }
}
