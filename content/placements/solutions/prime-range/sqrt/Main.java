import java.util.*;

public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (long d = 2; d * d <= n; d++)   // a divisor above sqrt(n) pairs with one below it
            if (n % d == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int L = sc.nextInt(), R = sc.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x = L; x <= R; x++)            // test every number in the range
            if (isPrime(x)) out.append(out.length() == 0 ? "" : " ").append(x);
        System.out.println(out.length() == 0 ? "-1" : out.toString());
    }
}
