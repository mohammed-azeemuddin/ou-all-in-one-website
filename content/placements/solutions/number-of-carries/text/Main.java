import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next();
        String b = sc.next();
        int width = Math.max(a.length(), b.length());
        a = "0".repeat(width - a.length()) + a;   // put zeros in front so both have the same length
        b = "0".repeat(width - b.length()) + b;

        int carry = 0, count = 0;
        for (int i = width - 1; i >= 0; i--) {    // last column first, like on paper
            int s = (a.charAt(i) - '0') + (b.charAt(i) - '0') + carry;
            carry = s >= 10 ? 1 : 0;
            count += carry;
        }
        System.out.println(count);
    }
}
