import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        String s = sc.next();
        long x = sc.nextLong(), y = sc.nextLong();

        long next1 = 0, next2 = 0;                     // answers for pos + 1 and pos + 2
        for (int pos = n; pos >= 0; pos--) {           // fill from the far bank back to the start
            long best = Long.MAX_VALUE;
            for (int step = 1; step <= 2; step++) {
                long price = (step == 1) ? x : y;
                int land = pos + step;
                if (land > n + 1) continue;                          // cannot jump past the far bank
                if (land <= n && s.charAt(land - 1) == '1') land--;  // loose stone: slip back one place
                if (land <= pos) continue;                           // went nowhere
                long rest = (land == pos + 1) ? next1 : next2;
                best = Math.min(best, price + rest);
            }
            next2 = next1;                             // slide one step left
            next1 = best;
        }
        System.out.println(next1);                     // the answer for position 0
    }
}
