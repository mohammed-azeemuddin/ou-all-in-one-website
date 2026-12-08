import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        Arrays.sort(a);
        // Walk down from the largest value until we meet a smaller one.
        int i = n - 1;
        while (i >= 0 && a[i] == a[n - 1]) i--;
        System.out.println(i >= 0 ? a[i] : -1);
    }
}
