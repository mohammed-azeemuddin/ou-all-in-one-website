import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        long k = sc.nextLong();
        long count = 0;
        for (int i = 0; i < n; i++) {            // start of the subarray
            long s = 0;
            for (int j = i; j < n; j++) {        // extend the end one element at a time
                s += a[j];
                if (s == k) count++;
            }
        }
        System.out.println(count);
    }
}
