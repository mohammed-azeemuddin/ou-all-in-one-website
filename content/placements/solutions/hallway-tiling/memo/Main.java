import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static final int START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)
    static int L;
    static long[][] memo;                                    // memo[last][pos], -1 if not worked out yet

    // ways to finish the row from pos when the last tile is `last`
    static long ways(int pos, int last) {
        if (pos == L) return last == NEED ? 0 : 1;           // the row may not end with a waiting 3
        if (memo[last][pos] != -1) return memo[last][pos];
        long res = ways(pos + 1, ONE);                       // a 1 can always go next
        if (pos + 3 <= L && last != NEED)
            res += ways(pos + 3, last == ONE ? OK : NEED);
        return memo[last][pos] = res % MOD;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        L = sc.nextInt();
        memo = new long[4][L + 1];
        for (long[] row : memo) Arrays.fill(row, -1);
        // Fill the memo from the far end first, so the recursion never goes deep.
        for (int pos = L; pos >= 1; pos--)
            for (int last = ONE; last <= NEED; last++) ways(pos, last);
        System.out.println(ways(0, START));
    }
}
