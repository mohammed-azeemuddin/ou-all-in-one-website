import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int m = sc.nextInt();
        long[] b = new long[m];
        for (int i = 0; i < m; i++) b[i] = sc.nextLong();
        StringBuilder sb = new StringBuilder();
        int i = 0, j = 0;                            // front of each array
        while (i < n || j < m) {
            long next;
            if (j == m || (i < n && a[i] <= b[j])) next = a[i++];   // take the smaller front element
            else next = b[j++];
            if (sb.length() > 0) sb.append(' ');
            sb.append(next);
        }
        System.out.println(sb);
    }
}
