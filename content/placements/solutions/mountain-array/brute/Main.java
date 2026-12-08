import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] base = new long[n];
        for (int i = 0; i < n; i++) {
            // The base element i suggests: its value minus its distance to the nearer end.
            base[i] = sc.nextLong() - Math.min(i, n - 1 - i);
        }

        int best = 0;
        for (int i = 0; i < n; i++) {
            // Count the elements that already fit a mountain with this base.
            int count = 0;
            for (int j = 0; j < n; j++)
                if (base[j] == base[i]) count++;
            best = Math.max(best, count);
        }
        System.out.println(n - best);
    }
}
