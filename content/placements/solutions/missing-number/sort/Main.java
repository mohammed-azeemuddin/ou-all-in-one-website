import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] a = new int[n - 1];
        for (int i = 0; i < n - 1; i++) a[i] = sc.nextInt();
        Arrays.sort(a);

        // In a full sorted list, index i holds i + 1. The first index that does not is the gap.
        int missing = n;                // if no gap is found, N itself is missing
        for (int i = 0; i < n - 1; i++) {
            if (a[i] != i + 1) {
                missing = i + 1;
                break;
            }
        }
        System.out.println(missing);
    }
}
