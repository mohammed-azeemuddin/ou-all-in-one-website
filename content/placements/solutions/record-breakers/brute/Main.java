import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int count = 0;
        for (int i = 0; i < n; i++) {
            // A record must beat every value before it (the first value always counts).
            boolean record = true;
            for (int j = 0; j < i; j++)
                if (a[j] >= a[i]) { record = false; break; }
            if (record) count++;
        }
        System.out.println(count);
    }
}
