import java.util.*;

public class Main {
    // Square-and-multiply: about log2(exp) steps instead of exp steps.
    static long power(long base, int exp) {
        long result = 1;
        while (exp > 0) {
            if (exp % 2 == 1) result *= base;
            base *= base;
            exp /= 2;
        }
        return result;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();

        // Count the digits (0 still has one digit).
        int d = 1;
        for (long m = n / 10; m > 0; m /= 10) d++;

        // Peel off digits with % 10 and add digit^d (can pass an int, so long).
        long total = 0, m = n;
        do {
            total += power(m % 10, d);
            m /= 10;
        } while (m > 0);
        System.out.println(total == n ? "YES" : "NO");
    }
}
