import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // Long.MIN_VALUE means "not found yet": every input fits in 32 bits, so it can never be a real value.
        long first = Long.MIN_VALUE, second = Long.MIN_VALUE;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x > first) {
                second = first;     // the old largest drops to second place
                first = x;
            } else if (x < first && x > second) {
                second = x;         // equal to first is skipped: we want distinct values
            }
        }
        System.out.println(second == Long.MIN_VALUE ? -1 : second);
    }
}
