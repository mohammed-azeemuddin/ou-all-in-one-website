import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int[] dp = new int[n];         // dp[i] = longest increasing subsequence that ends at a[i]
        int answer = 0;
        for (int i = 0; i < n; i++) {
            dp[i] = 1;
            for (int j = 0; j < i; j++)
                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j] + 1);   // put a[i] after the one ending at a[j]
            answer = Math.max(answer, dp[i]);
        }
        System.out.println(answer);
    }
}
