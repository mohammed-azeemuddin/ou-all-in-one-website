import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        HashSet<Integer> cur = new HashSet<>();   // ORs of the subarrays that end at the current element
        HashSet<Integer> values = new HashSet<>();
        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            HashSet<Integer> next = new HashSet<>();
            next.add(x);                          // the subarray holding x alone
            for (int v : cur) next.add(v | x);    // extend every subarray ending one step earlier
            cur = next;
            values.addAll(cur);
        }
        System.out.println(values.size());
    }
}
