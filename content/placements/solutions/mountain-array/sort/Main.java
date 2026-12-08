import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] base = new long[n];
        for (int i = 0; i < n; i++)
            base[i] = sc.nextLong() - Math.min(i, n - 1 - i);   // the base element i suggests
        // Sort so equal bases sit together.
        Arrays.sort(base);

        // The longest block of equal values is the most common base.
        int best = 1, run = 1;
        for (int i = 1; i < n; i++) {
            run = (base[i] == base[i - 1]) ? run + 1 : 1;
            best = Math.max(best, run);
        }
        System.out.println(n - best);
    }
}
