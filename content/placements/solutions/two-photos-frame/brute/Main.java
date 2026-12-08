import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long L = sc.nextLong();
        long[] s = new long[n], w = new long[n];
        for (int i = 0; i < n; i++) s[i] = sc.nextLong();
        for (int i = 0; i < n; i++) w[i] = sc.nextLong();

        // Try every pair of different photographs.
        long best = -1;
        for (int i = 0; i < n; i++)
            for (int j = i + 1; j < n; j++)
                if (w[i] + w[j] <= L)                // both fit in the frame
                    best = Math.max(best, s[i] + s[j]);
        System.out.println(best);
    }
}
