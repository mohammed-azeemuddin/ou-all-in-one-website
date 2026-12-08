import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int L = sc.nextInt();
        final long MOD = 1000000007L;
        final int START = 0, ONE = 1, OK = 2, NEED = 3;   // what the last tile is (NEED = a 3 still waiting for a 1)

        // Build every tile sequence one tile at a time, using a stack instead of recursion.
        ArrayDeque<int[]> stack = new ArrayDeque<>();
        stack.push(new int[]{0, START});                  // (metres covered so far, last tile)
        long count = 0;
        while (!stack.isEmpty()) {
            int[] top = stack.pop();
            int pos = top[0], last = top[1];
            if (pos == L) {
                if (last != NEED) count = (count + 1) % MOD;   // the row may not end with a waiting 3
                continue;
            }
            stack.push(new int[]{pos + 1, ONE});          // a 1 can always go next
            if (pos + 3 <= L && last != NEED)
                stack.push(new int[]{pos + 3, last == ONE ? OK : NEED});
        }
        System.out.println(count);
    }
}
