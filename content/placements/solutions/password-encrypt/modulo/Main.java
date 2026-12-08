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

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = sc.nextInt();
        if (!valid(s)) {
            System.out.println("Error!");
            return;
        }
        // place in the alphabet (or digits), plus n, wrapped with the remainder
        StringBuilder out = new StringBuilder();
        for (char c : s.toCharArray()) {
            if (c >= 'A' && c <= 'Z') c = (char) ((c - 'A' + n) % 26 + 'A');
            else if (c >= 'a' && c <= 'z') c = (char) ((c - 'a' + n) % 26 + 'a');
            else if (c >= '0' && c <= '9') c = (char) ((c - '0' + n) % 10 + '0');
            out.append(c);
        }
        System.out.println(out);
    }
}
