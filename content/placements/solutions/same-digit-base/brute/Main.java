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
        // Try bases in order; base m + 1 always works (m is one digit there).
        long b = 2;
        while (!allSame(m, b)) b++;
        System.out.println(b);
    }
}
