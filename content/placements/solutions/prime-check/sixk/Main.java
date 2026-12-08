import java.util.*;

public class Main {
    static boolean isPrime(long n) {
        if (n < 2) return false;
        if (n < 4) return true;                         // 2 and 3
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (long d = 5; d * d <= n; d += 6)            // try only 6k - 1 and 6k + 1
            if (n % d == 0 || n % (d + 2) == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        System.out.println(isPrime(n) ? "YES" : "NO");
    }
}
