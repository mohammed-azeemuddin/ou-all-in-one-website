import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int count = 0;
        for (int i = 0; i + 2 < n; i++)          // the group a[i], a[i+1], a[i+2]
            if (a[i] + a[i + 2] == a[i + 1]) count++;
        System.out.println(count);
    }
}
