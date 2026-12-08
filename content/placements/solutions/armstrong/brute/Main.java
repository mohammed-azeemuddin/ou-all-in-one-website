import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        long n = Long.parseLong(s);
        int d = s.length();   // number of digits

        long total = 0;   // can reach 10 × 9^10, more than an int holds
        for (char ch : s.toCharArray()) {
            int digit = ch - '0';
            // Raise the digit to the power d by multiplying it d times.
            long power = 1;
            for (int k = 0; k < d; k++) power *= digit;
            total += power;
        }
        System.out.println(total == n ? "YES" : "NO");
    }
}
