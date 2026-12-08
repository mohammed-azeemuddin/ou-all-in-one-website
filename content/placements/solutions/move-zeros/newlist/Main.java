import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        long[] result = new long[n];    // Java fills a new array with zeros
        int size = 0;
        for (long x : a)
            if (x != 0) result[size++] = x;     // the non-zero numbers, in order

        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(result[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
