import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] a = new int[n - 1];       // the N - 1 numbers that remain
        for (int i = 0; i < n - 1; i++) a[i] = sc.nextInt();

        // Try 1, 2, 3, ... and scan the list for each one.
        for (int x = 1; x <= n; x++) {
            boolean found = false;
            for (int v : a)
                if (v == x) { found = true; break; }
            if (!found) {
                System.out.println(x);
                break;
            }
        }
    }
}
