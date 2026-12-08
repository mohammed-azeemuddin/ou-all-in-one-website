import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // cur = best sum of a subarray that ends at the current index.
        long cur = sc.nextLong(), best = cur;
        for (int i = 1; i < n; i++) {
            long x = sc.nextLong();
            cur = Math.max(x, cur + x);   // start fresh at x, or extend the previous run
            best = Math.max(best, cur);
        }
        System.out.println(best);
    }
}
