import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long b = sc.nextLong();
        long f = sc.nextLong();
        long x = sc.nextLong();
        long y = sc.nextLong();

        long best = 0;
        long maxClub = Math.min(b / 3, f / 2);
        for (long c = 0; c <= maxClub; c++) {                // c club sandwiches
            long p = Math.min((b - 3 * c) / 2, f - 2 * c);    // as many plain ones as the rest allows
            best = Math.max(best, p * x + c * y);
        }
        System.out.println(best);
    }
}
