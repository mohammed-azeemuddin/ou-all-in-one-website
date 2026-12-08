import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long k = sc.nextLong(), L = sc.nextLong();
        long[] exact = new long[n];     // strips that are an exact multiple of L: m pieces for m - 1 cuts
        int count = 0;
        long pool = 0;                  // cuts that give exactly one piece each
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x % L == 0) exact[count++] = x / L;
            else pool += x / L;
        }
        Arrays.sort(exact, 0, count);

        long total = 0, cuts = k;
        for (int i = 0; i < count; i++) {   // finish the cheapest exact strips first
            long m = exact[i];
            if (m - 1 <= cuts) {
                cuts -= m - 1;
                total += m;
            } else {
                pool += m - 1;          // cannot finish it, but its cuts still give one piece each
            }
        }
        System.out.println(total + Math.min(cuts, pool));   // spend the cuts that are left
    }
}
