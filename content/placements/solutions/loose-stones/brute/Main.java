import java.util.*;

public class Main {
    static int n;
    static String s;
    static long x, y;

    // cheapest way to get from pos to the far bank, trying both jumps every time
    static long minCost(int pos) {
        if (pos == n + 1) return 0;
        long best = Long.MAX_VALUE;
        for (int step = 1; step <= 2; step++) {
            long price = (step == 1) ? x : y;
            int land = pos + step;
            if (land > n + 1) continue;                          // cannot jump past the far bank
            if (land <= n && s.charAt(land - 1) == '1') land--;  // loose stone: slip back one place
            if (land <= pos) continue;                           // went nowhere
            best = Math.min(best, price + minCost(land));
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        s = sc.next();
        x = sc.nextLong();
        y = sc.nextLong();
        System.out.println(minCost(0));
    }
}
