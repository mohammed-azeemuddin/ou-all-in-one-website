import java.util.*;

public class Main {
    static long[] mergeSort(long[] arr) {
        if (arr.length <= 1) return arr;
        int mid = arr.length / 2;
        long[] left = mergeSort(Arrays.copyOfRange(arr, 0, mid));          // sort each half
        long[] right = mergeSort(Arrays.copyOfRange(arr, mid, arr.length));
        long[] out = new long[arr.length];
        int i = 0, j = 0, k = 0;
        while (i < left.length && j < right.length)                       // merge the two sorted halves
            out[k++] = left[i] <= right[j] ? left[i++] : right[j++];
        while (i < left.length) out[k++] = left[i++];
        while (j < right.length) out[k++] = right[j++];
        return out;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextLong();
        int m = sc.nextInt();
        long[] all = Arrays.copyOf(a, n + m);                              // join both arrays
        for (int i = 0; i < m; i++) all[n + i] = sc.nextLong();
        long[] sorted = mergeSort(all);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < sorted.length; i++) {
            if (i > 0) sb.append(' ');
            sb.append(sorted[i]);
        }
        System.out.println(sb);
    }
}
