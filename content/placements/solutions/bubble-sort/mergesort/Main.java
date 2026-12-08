import java.util.*;

public class Main {
    static int[] a, tmp;

    // sorts a[lo..hi) and returns the number of inversions inside it
    static long sortCount(int lo, int hi) {
        if (hi - lo <= 1) return 0;
        int mid = (lo + hi) / 2;
        long inv = sortCount(lo, mid) + sortCount(mid, hi);
        int i = lo, j = mid, k = lo;
        while (i < mid && j < hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else {
                tmp[k++] = a[j++];
                inv += mid - i;              // a[j] is smaller than every left number still waiting
            }
        }
        while (i < mid) tmp[k++] = a[i++];
        while (j < hi) tmp[k++] = a[j++];
        for (int t = lo; t < hi; t++) a[t] = tmp[t];
        return inv;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        a = new int[n];
        tmp = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        long swaps = sortCount(0, n);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < n; i++) sb.append(a[i]).append(i + 1 < n ? " " : "");
        System.out.println(sb);
        System.out.println(swaps);
    }
}
