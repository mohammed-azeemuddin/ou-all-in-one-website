import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        final long MOD = 1000000007L;
        final int MAXE = 17;                         // 2^17 > 10^5, so no exponent is bigger

        // Pascal's triangle mod MOD, big enough for C(e + k - 1, e).
        int rows = MAXE + k;
        long[][] C = new long[rows + 1][MAXE + 1];
        for (int a = 0; a <= rows; a++) {
            C[a][0] = 1;
            for (int b = 1; b <= Math.min(a, MAXE); b++) C[a][b] = (C[a - 1][b - 1] + C[a - 1][b]) % MOD;
        }
        // chains[e]: ways for one prime's exponent to climb to e over the array
        long[] chains = new long[MAXE + 1];
        for (int e = 0; e <= MAXE; e++) chains[e] = C[e + k - 1][e];

        // smallest prime factor of every number up to n
        int[] spf = new int[n + 1];
        for (int i = 0; i <= n; i++) spf[i] = i;
        for (long p = 2; p * p <= n; p++)
            if (spf[(int) p] == p)
                for (long q = p * p; q <= n; q += p)
                    if (spf[(int) q] == q) spf[(int) q] = (int) p;

        long answer = 0;
        for (int m = 1; m <= n; m++) {
            long ways = 1;
            int x = m;
            while (x > 1) {
                int p = spf[x], e = 0;
                while (x % p == 0) { x /= p; e++; }      // exponent of p in m
                ways = ways * chains[e] % MOD;
            }
            answer = (answer + ways) % MOD;              // chains that end at m
        }
        System.out.println(answer);
    }
}
