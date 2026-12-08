import java.util.*;

public class Main {
    static boolean valid(String s) {
        boolean digit = false, upper = false, lower = false, special = false;
        for (char c : s.toCharArray()) {
            if (c >= '0' && c <= '9') digit = true;
            else if (c >= 'A' && c <= 'Z') upper = true;
            else if (c >= 'a' && c <= 'z') lower = true;
            else special = true;          // not a letter or digit
        }
        return s.length() >= 8 && digit && upper && lower && special;
    }

    // move one place forward, wrapping around
    static char nextChar(char c) {
        if (c == 'Z') return 'A';
        if (c == 'z') return 'a';
        if (c == '9') return '0';
        return (char) (c + 1);
    }

    static boolean isLetterOrDigit(char c) {
        return (c >= '0' && c <= '9') || (c >= 'A' && c <= 'Z') || (c >= 'a' && c <= 'z');
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = sc.nextInt();
        if (!valid(s)) {
            System.out.println("Error!");
            return;
        }
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (isLetterOrDigit(c))
                for (int k = 0; k < n; k++) c = nextChar(c);   // N single steps
            out.append(c);
        }
        System.out.println(out);
    }
}
