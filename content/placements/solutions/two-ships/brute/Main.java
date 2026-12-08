import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static int n, ca, cb, d;
    static int[] w;

    static long go(int i, int a, int b) {
        // Containers 0..i-1 are loaded: ship A has a, ship B has b.
        if (i == n) return (a <= ca && b <= cb && Math.abs(a - b) < d) ? 1 : 0;
        // Container i goes on ship A, or on ship B.
        return (go(i + 1, a + w[i], b) + go(i + 1, a, b + w[i])) % MOD;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        w = new int[n];
        for (int i = 0; i < n; i++) w[i] = sc.nextInt();
        ca = sc.nextInt();
        cb = sc.nextInt();
        d = sc.nextInt();
        System.out.println(go(0, 0, 0));
    }
}
