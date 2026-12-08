import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        Arrays.sort(a);
        long total = 0;
        for (int i = 0; i < n; i += 2) total += a[i];   // pairs (a[0], a[1]), (a[2], a[3]), ...: take the smaller
        System.out.println(total);
    }
}
