import java.util.*;

public class Main {
    static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();

        // How many times each letter appears.
        int[] count = new int[26];
        for (char ch : s.toCharArray()) count[ch - 'a']++;

        // The answer is the GCD of all the counts (gcd(g, 0) = g, so missing letters change nothing).
        int g = 0;
        for (int c : count) g = gcd(g, c);
        System.out.println(g);
    }
}
