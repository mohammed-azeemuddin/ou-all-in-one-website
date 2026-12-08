import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] tails = new long[n];   // tails[k] = smallest number that ends an increasing subsequence of length k + 1
        int len = 0;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            // binary search for the first tail >= x
            int lo = 0, hi = len;
            while (lo < hi) {
                int mid = (lo + hi) / 2;
                if (tails[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = x;               // replace it, or append when lo == len
            if (lo == len) len++;
        }
        System.out.println(len);
    }
}
