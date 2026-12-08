import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int n, k;

    // number of ways to finish an array whose last element is v and has `length` elements
    static long countWays(int v, int length) {
        if (length == k) return 1;
        long total = 0;
        for (int m = v; m <= n; m += v)          // the next element must be a multiple of v
            total = (total + countWays(m, length + 1)) % MOD;
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        long answer = 0;
        for (int v = 1; v <= n; v++) answer = (answer + countWays(v, 1)) % MOD;
        System.out.println(answer);
    }
}
