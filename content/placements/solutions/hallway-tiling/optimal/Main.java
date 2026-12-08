import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int L = sc.nextInt();
        final long MOD = 1000000007L;

        // one[i]:  rows of length i that end with a 1-metre tile
        // ok[i]:   rows that end with a 3 that already has a 1 before it
        // need[i]: rows that end with a 3 that still needs a 1 after it
        long[] one = new long[L + 1], ok = new long[L + 1], need = new long[L + 1];
        for (int i = 1; i <= L; i++) {
            one[i] = (i == 1) ? 1 : (one[i - 1] + ok[i - 1] + need[i - 1]) % MOD;
            if (i == 3) {
                need[i] = 1;                 // a 3 at the very start waits for a 1
            } else if (i > 3) {
                ok[i] = one[i - 3];          // 3 placed right after a 1
                need[i] = ok[i - 3];         // 3 after a happy 3 still needs a 1
            }
        }
        System.out.println((one[L] + ok[L]) % MOD);   // the row may not end with a waiting 3
    }
}
