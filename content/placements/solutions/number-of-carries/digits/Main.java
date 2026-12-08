import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long a = sc.nextLong();      // up to 10^18 fits in long
        long b = sc.nextLong();
        int carry = 0, count = 0;
        while (a > 0 || b > 0) {
            int s = (int) (a % 10 + b % 10) + carry;   // last digits plus the carry from the right
            carry = s >= 10 ? 1 : 0;
            count += carry;
            a /= 10;                                   // drop the last digit
            b /= 10;
        }
        System.out.println(count);
    }
}
