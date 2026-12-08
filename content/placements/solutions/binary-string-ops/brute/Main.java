import java.util.*;

public class Main {
    static int apply(int x, char op, int y) {
        if (op == 'A') return x & y;   // AND
        if (op == 'B') return x | y;   // OR
        return x ^ y;                  // C = XOR
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        // Replace the first "bit operator bit" with its result until one bit is left.
        while (s.length() > 1) {
            int value = apply(s.charAt(0) - '0', s.charAt(1), s.charAt(2) - '0');
            s = value + s.substring(3);   // builds a new, slightly shorter string each time
        }
        System.out.println(s);
    }
}
