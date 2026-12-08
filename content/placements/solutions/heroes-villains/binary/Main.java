import java.util.*;

public class Main {
    static int n, m;
    static long H;
    static long[] v;

    // Remove the first s villains, then play out the fight.
    static boolean win(int s) {
        int heroes = m, i = s;
        long h = H;
        while (i < n) {
            if (heroes == 0) return false;
            if (h > v[i]) { h -= v[i]; i++; }              // villain falls
            else if (h == v[i]) { heroes--; h = H; i++; }  // both are out
            else { heroes--; h = H; }                      // hero is out, villain stays
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        m = sc.nextInt();
        H = sc.nextLong();
        v = new long[n];
        for (int i = 0; i < n; i++) v[i] = sc.nextLong();

        // Removing more never hurts, so binary-search the first s that wins.
        int lo = 0, hi = n;                 // win(n) is always true
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (win(mid)) hi = mid;         // mid works: the answer is mid or smaller
            else lo = mid + 1;              // mid fails: the answer is bigger
        }
        System.out.println(lo);
    }
}
