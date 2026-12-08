import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) {
            long best = -1;                      // the last element gets -1
            if (i + 1 < n) {
                best = a[i + 1];
                for (int j = i + 2; j < n; j++)  // scan every element to the right
                    best = Math.max(best, a[j]);
            }
            if (i > 0) sb.append(' ');
            sb.append(best);
        }
        System.out.println(sb);
    }
}
