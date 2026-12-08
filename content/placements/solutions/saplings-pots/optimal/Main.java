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
        Arrays.sort(pots);

        int j = 0;          // next unused pot
        int count = 0;
        for (long r : saplings) {                      // narrowest sapling first
            while (j < m && pots[j] < r) j++;          // too narrow for this and every later sapling
            if (j < m && pots[j] <= 2 * r) {           // the narrowest pot that is wide enough fits
                count++;
                j++;
            }
        }
        System.out.println(count);
    }
}
