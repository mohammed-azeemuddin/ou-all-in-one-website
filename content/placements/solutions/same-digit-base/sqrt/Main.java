import java.util.*;

public class Main {
    // Write m in base b and check that every digit equals the last one.
    static boolean allSame(long m, long b) {
        long last = m % b;
        while (m > 0) {
            if (m % b != last) return false;
            m /= b;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long m = sc.nextLong();

        // Bases with b * b <= m: m has 3 or more digits, so check them one by one.
        for (long b = 2; b * b <= m; b++) {
            if (allSame(m, b)) {
                System.out.println(b);
                return;
            }
        }

        // Two equal digits d d: m = d * (b + 1) with d < b, so b = m / d - 1 for a divisor d.
        long answer = m + 1;   // one digit in base m + 1 if nothing else works
        for (long d = 1; d * d <= m; d++) {
            if (m % d == 0) {
                long base = m / d - 1;
                if (base > d && base * base > m) answer = Math.min(answer, base);
            }
        }
        System.out.println(answer);
    }
}
