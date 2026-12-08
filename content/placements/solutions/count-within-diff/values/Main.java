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
        for (long v = num - d; v <= num + d; v++)    // every value within distance D of num
            for (long x : a)                         // how many times it appears in the array
                if (x == v) count++;
        System.out.println(count > 0 ? count : -1);
    }
}
