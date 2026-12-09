import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), a = sc.nextInt(), b = sc.nextInt();
        long p = sc.nextLong();
        int[] c = new int[n];
        for (int i = 0; i < n; i++) c[i] = sc.nextInt();
        long INF = Long.MAX_VALUE / 4;
        int[] mask = new int[n + 1];
        for (int i = 0; i < n; i++) mask[i + 1] = mask[i] ^ (1 << c[i]);

        long[] dp = new long[n + 1];
        Arrays.fill(dp, INF);
        dp[0] = 0;
        ArrayDeque<Integer> anyq = new ArrayDeque<>();            // window indices, dp increasing
        HashMap<Integer, ArrayDeque<Integer>> byMask = new HashMap<>();
        for (int j = a; j <= n; j++) {
            int i = j - a;                    // index i just entered the window [j - b, j - a]
            if (dp[i] < INF) {
                while (!anyq.isEmpty() && dp[anyq.peekLast()] >= dp[i]) anyq.pollLast();
                anyq.addLast(i);
                ArrayDeque<Integer> q = byMask.computeIfAbsent(mask[i], x -> new ArrayDeque<>());
                while (!q.isEmpty() && dp[q.peekLast()] >= dp[i]) q.pollLast();
                q.addLast(i);
            }
            while (!anyq.isEmpty() && anyq.peekFirst() < j - b) anyq.pollFirst();   // left the window
            long best = INF;
            if (!anyq.isEmpty()) best = dp[anyq.peekFirst()] + p;                   // any piece costs at most P
            ArrayDeque<Integer> q = byMask.get(mask[j]);
            if (q != null) {
                while (!q.isEmpty() && q.peekFirst() < j - b) q.pollFirst();
                if (!q.isEmpty()) best = Math.min(best, dp[q.peekFirst()] + 1);     // equal masks: balanced
            }
            dp[j] = best;
        }
        System.out.println(dp[n] < INF ? dp[n] : -1);
    }
}
