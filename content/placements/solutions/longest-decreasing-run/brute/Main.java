import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int best = 1;
        for (int i = 0; i < n; i++) {                    // start a run at i
            int j = i;
            while (j + 1 < n && a[j + 1] < a[j]) j++;    // extend while it keeps dropping
            best = Math.max(best, j - i + 1);
        }
        System.out.println(best);
    }
}
