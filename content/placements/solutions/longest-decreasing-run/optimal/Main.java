import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int best = 1, cur = 1;                   // cur = length of the decreasing run ending here
        for (int i = 1; i < n; i++) {
            if (a[i] < a[i - 1]) cur++;          // the run continues
            else cur = 1;                        // broken: a new run starts here
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
