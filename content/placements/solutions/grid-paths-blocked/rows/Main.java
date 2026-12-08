import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        final long MOD = 1000000007L;
        int R = sc.nextInt();
        int C = sc.nextInt();

        // prev = the row above, cur = the row being filled (1-based, index 0 is a zero border).
        long[] prev = new long[C + 1], cur = new long[C + 1];
        for (int r = 0; r < R; r++) {
            String row = sc.next();
            for (int c = 1; c <= C; c++) {
                if (row.charAt(c - 1) == '#') cur[c] = 0;                  // blocked
                else if (r == 0 && c == 1) cur[c] = 1;                     // the start
                else cur[c] = (prev[c] + cur[c - 1] + prev[c - 1]) % MOD;
            }
            long[] t = prev; prev = cur; cur = t;   // this row is the row above for the next one
        }
        System.out.println(prev[C]);
    }
}
