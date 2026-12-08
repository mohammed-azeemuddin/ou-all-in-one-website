import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        long k = sc.nextLong() % n;     // N shifts bring the array back, so only K mod N matter

        // Each element at index i lands at index (i + k) mod n.
        long[] result = new long[n];
        for (int i = 0; i < n; i++) result[(int) ((i + k) % n)] = a[i];
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(result[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
