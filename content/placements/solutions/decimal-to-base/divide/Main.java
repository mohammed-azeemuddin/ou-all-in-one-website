import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        long b = sc.nextLong();
        String DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        if (n == 0) {
            System.out.println("0");
            return;
        }
        StringBuilder out = new StringBuilder();
        while (n > 0) {
            out.append(DIGITS.charAt((int) (n % b)));   // the last digit in base b
            n /= b;                                     // remove it
        }
        System.out.println(out.reverse());              // digits came out right to left
    }
}
