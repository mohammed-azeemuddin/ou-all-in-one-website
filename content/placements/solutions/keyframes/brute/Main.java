import java.util.*;

public class Main {
    static int n, k;
    static long[] b;
    static boolean[] chosen;
    static long best = Long.MAX_VALUE;

    // Decide frame t onwards; left = keyframes still to pick.
    static void go(int t, int left) {
        if (left > n - t) return;               // not enough frames remain
        if (t == n) {
            long total = 0;
            int key = 0;                        // the most recent keyframe
            for (int i = 0; i < n; i++) {
                if (chosen[i]) key = i;
                else total += Math.abs(b[i] - b[key]);
            }
            best = Math.min(best, total);
            return;
        }
        if (left > 0) {
            chosen[t] = true;                   // make frame t a keyframe
            go(t + 1, left - 1);
            chosen[t] = false;
        }
        // or leave it as an ordinary frame
        if (left <= n - t - 1) go(t + 1, left);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        b = new long[n];
        chosen = new boolean[n];
        for (int i = 0; i < n; i++) b[i] = sc.nextLong();
        chosen[0] = true;                       // frame 0 is always a keyframe
        go(1, k - 1);
        System.out.println(best);
    }
}
