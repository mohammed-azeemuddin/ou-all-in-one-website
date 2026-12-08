import java.util.*;

public class Main {
    static String a, b;

    // LCS of a[i..] and b[j..]
    static int lcs(int i, int j) {
        if (i == a.length() || j == b.length()) return 0;            // one string is used up
        if (a.charAt(i) == b.charAt(j)) return 1 + lcs(i + 1, j + 1); // take this matching character
        return Math.max(lcs(i + 1, j), lcs(i, j + 1));               // skip a character from a, or from b
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        a = sc.next();
        b = sc.next();
        System.out.println(lcs(0, 0));
    }
}
