import java.util.*;

public class Main {
    static boolean isPrime(long n) {
        if (n < 2) return false;
        for (long d = 2; d * d <= n; d++)   // a divisor above sqrt(n) pairs with one below it
            if (n % d == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        long asciiSum = 0;
        for (char ch : s.toCharArray()) asciiSum += ch;   // add up the ASCII codes
        System.out.println(isPrime(s.length()) && isPrime(asciiSum) ? "Yes" : "No");
    }
}
