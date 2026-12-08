import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        int w = 0;                      // a[0 .. w-1] are the even numbers placed so far
        for (int i = 0; i < n; i++) {
            if (a[i] % 2 == 0) {
                long x = a[i];
                for (int k = i; k > w; k--) a[k] = a[k - 1];   // shift the odd block right
                a[w++] = x;             // the even number takes the freed place
            }
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(a[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
