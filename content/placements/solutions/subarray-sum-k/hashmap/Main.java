import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        long k = sc.nextLong();
        HashMap<Long, Long> seen = new HashMap<>();  // prefix sum -> how many times it has appeared
        seen.put(0L, 1L);                            // the empty prefix
        long s = 0, count = 0;
        for (int i = 0; i < n; i++) {
            s += a[i];
            count += seen.getOrDefault(s - k, 0L);   // earlier prefixes that leave exactly K
            seen.merge(s, 1L, Long::sum);
        }
        System.out.println(count);
    }
}
