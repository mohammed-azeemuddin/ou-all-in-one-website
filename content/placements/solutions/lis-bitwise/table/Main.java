import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();

        // best[i] = longest valid subsequence that ends at a[i]
        int[] best = new int[n];
        int answer = 0;
        for (int i = 0; i < n; i++) {
            best[i] = 1;
            for (int j = 0; j < i; j++)
                if (a[j] < a[i] && (a[j] & a[i]) * 2 < (a[j] | a[i]))
                    best[i] = Math.max(best[i], best[j] + 1);
            answer = Math.max(answer, best[i]);
        }
        System.out.println(answer);
    }
}
