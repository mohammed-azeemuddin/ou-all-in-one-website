import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        long num = sc.nextLong();
        long d = sc.nextLong();
        int count = 0;
        for (long x : a)
            if (Math.abs(x - num) <= d) count++;    // within distance D of num
        System.out.println(count > 0 ? count : -1);
    }
}
