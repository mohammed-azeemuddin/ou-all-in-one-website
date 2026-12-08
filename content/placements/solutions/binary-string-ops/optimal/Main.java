import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int value = s.charAt(0) - '0';
        // Operators sit at odd positions; the bit after each one is its right side.
        for (int i = 1; i + 1 < s.length(); i += 2) {
            char op = s.charAt(i);
            int bit = s.charAt(i + 1) - '0';
            if (op == 'A') value &= bit;        // AND
            else if (op == 'B') value |= bit;   // OR
            else value ^= bit;                  // C = XOR
        }
        System.out.println(value);
    }
}
