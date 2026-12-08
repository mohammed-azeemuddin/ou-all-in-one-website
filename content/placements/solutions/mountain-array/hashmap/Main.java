import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // Count how many elements suggest each base.
        HashMap<Long, Integer> count = new HashMap<>();
        int best = 0;
        for (int i = 0; i < n; i++) {
            long b = sc.nextLong() - Math.min(i, n - 1 - i);   // the base element i suggests
            int c = count.getOrDefault(b, 0) + 1;
            count.put(b, c);
            best = Math.max(best, c);
        }
        System.out.println(n - best);
    }
}
