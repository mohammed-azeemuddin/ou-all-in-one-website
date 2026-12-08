import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        StringBuilder sb = new StringBuilder();
        for (long x : a) if (x % 2 == 0) sb.append(x).append(' ');   // even numbers in order
        for (long x : a) if (x % 2 != 0) sb.append(x).append(' ');   // then odd numbers in order
        System.out.println(sb.toString().trim());
    }
}
