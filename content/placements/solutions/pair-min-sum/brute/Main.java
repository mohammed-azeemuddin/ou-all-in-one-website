import java.util.*;

public class Main {
    static int n;
    static long[] a;
    static boolean[] used;

    // best sum of minimums for the numbers that have no partner yet
    static long best() {
        int i = 0;
        while (i < n && used[i]) i++;
        if (i == n) return 0;                    // everyone is paired
        used[i] = true;
        long result = Long.MIN_VALUE;
        for (int j = i + 1; j < n; j++) {        // try every free partner for number i
            if (used[j]) continue;
            used[j] = true;
            result = Math.max(result, Math.min(a[i], a[j]) + best());
            used[j] = false;
        }
        used[i] = false;
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        a = new long[n];
        used = new boolean[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        System.out.println(best());
    }
}
