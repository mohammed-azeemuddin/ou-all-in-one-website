import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt(), m = sc.nextInt();
        long[] saplings = new long[n], pots = new long[m];
        for (int i = 0; i < n; i++) saplings[i] = sc.nextLong();
        for (int i = 0; i < m; i++) pots[i] = sc.nextLong();
        Arrays.sort(saplings);

        boolean[] used = new boolean[m];
        int count = 0;
        for (long r : saplings) {                      // narrowest sapling first
            int pick = -1;
            for (int j = 0; j < m; j++)                // look at every pot for the narrowest one that fits
                if (!used[j] && r <= pots[j] && pots[j] <= 2 * r)
                    if (pick == -1 || pots[j] < pots[pick]) pick = j;
            if (pick != -1) {
                used[pick] = true;
                count++;
            }
        }
        System.out.println(count);
    }
}
