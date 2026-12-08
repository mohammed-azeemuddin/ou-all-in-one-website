import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length();
        // first[t + n] = the first index where the running total was t (totals go from -n to n)
        int[] first = new int[2 * n + 1];
        Arrays.fill(first, Integer.MIN_VALUE);
        first[n] = -1;                          // total 0 before the string starts
        int total = 0, best = 0;
        for (int i = 0; i < n; i++) {
            total += (s.charAt(i) == '1') ? 1 : -1;
            if (first[total + n] != Integer.MIN_VALUE)
                best = Math.max(best, i - first[total + n]);   // the part after that index is balanced
            else
                first[total + n] = i;
        }
        System.out.println(best);
    }
}
