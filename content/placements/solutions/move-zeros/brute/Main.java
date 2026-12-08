import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int end = n - 1;                // everything after end is already finished
        for (int i = n - 1; i >= 0; i--) {
            if (a[i] == 0) {
                // Carry this zero right, one swap at a time, until it reaches end.
                for (int k = i; k < end; k++) {
                    long t = a[k]; a[k] = a[k + 1]; a[k + 1] = t;
                }
                end--;
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(a[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
