import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        HashSet<Integer> values = new HashSet<>();
        for (int i = 0; i < n; i++) {         // start of the subarray
            int cur = 0;
            for (int j = i; j < n; j++) {     // grow the end one step at a time
                cur |= a[j];
                values.add(cur);
            }
        }
        System.out.println(values.size());
    }
}
