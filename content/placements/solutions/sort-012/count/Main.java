import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] a = new int[n];
        int[] count = new int[3];
        for (int i = 0; i < n; i++) {         // pass 1: count each value
            a[i] = sc.nextInt();
            count[a[i]]++;
        }
        int k = 0;
        for (int v = 0; v < 3; v++)           // pass 2: write them back in order
            for (int c = 0; c < count[v]; c++) a[k++] = v;
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(a[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
    }
}
