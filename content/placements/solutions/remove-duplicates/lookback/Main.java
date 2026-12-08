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
            boolean repeat = false;
            for (int j = 0; j < i; j++)            // is the same value somewhere before?
                if (a[j] == a[i]) { repeat = true; break; }
            if (!repeat) {                          // first time we see it
                if (sb.length() > 0) sb.append(' ');
                sb.append(a[i]);
            }
        }
        System.out.println(sb);
    }
}
