import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), w = sc.nextInt();
        long g = sc.nextLong();
        long[] h = new long[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextLong();
        Arrays.sort(h);

        // Try every group of students. chosen[] counts up like a binary odometer.
        boolean[] chosen = new boolean[n];
        long[] group = new long[n];
        int best = 0;
        while (true) {
            int m = 0;                                   // group is already sorted
            for (int i = 0; i < n; i++)
                if (chosen[i]) group[m++] = h[i];
            if (m > 0 && m % w == 0) {
                // The rows must be the sorted group cut into pieces of w.
                boolean ok = true;
                for (int start = w; start < m; start += w)
                    if (group[start] < group[start - 1] + g) { ok = false; break; }
                if (ok) best = Math.max(best, m / w);
            }
            // Move to the next group.
            int i = n - 1;
            while (i >= 0 && chosen[i]) chosen[i--] = false;
            if (i < 0) break;        // tried every group
            chosen[i] = true;
        }
        System.out.println(best);
    }
}
