import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long e = sc.nextLong();
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        Arrays.sort(a);                  // smallest first, so walk from the end

        int count = 0;
        for (int i = n - 1; i >= 0; i--) {
            // Do each exercise twice before moving to the next one.
            for (int t = 0; t < 2; t++) {
                e -= a[i];
                count++;
                if (e <= 0) { System.out.println(count); return; }
            }
        }
        System.out.println(-1);
    }
}
