import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int w = 0;                      // next place to write a non-zero number
        for (int i = 0; i < n; i++)
            if (a[i] != 0) a[w++] = a[i];
        for (int i = w; i < n; i++) a[i] = 0;   // everything after them becomes 0

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(a[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
