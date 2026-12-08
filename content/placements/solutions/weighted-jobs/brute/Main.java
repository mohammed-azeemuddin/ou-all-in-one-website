import java.util.*;

public class Main {
    static int n;
    static long[][] jobs;   // (start, end, profit), sorted by start

    // Largest profit using only jobs i, i + 1, ... (sorted by start).
    static long best(int i) {
        if (i == n) return 0;
        int nxt = i + 1;
        while (nxt < n && jobs[nxt][0] < jobs[i][1]) nxt++;     // first job that starts at or after this one ends
        return Math.max(best(i + 1), jobs[i][2] + best(nxt));   // skip it, or take it
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        jobs = new long[n][3];
        for (int i = 0; i < n; i++) {
            jobs[i][0] = sc.nextLong();
            jobs[i][1] = sc.nextLong();
            jobs[i][2] = sc.nextLong();
        }
        Arrays.sort(jobs, (a, b) -> Long.compare(a[0], b[0]));
        System.out.println(best(0));
    }
}
