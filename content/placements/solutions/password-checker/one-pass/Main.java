import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        boolean hasUpper = false, hasDigit = false, hasBad = false;
        // One pass: set a flag for each rule the character touches.
        for (char c : s.toCharArray()) {
            if (c >= 'A' && c <= 'Z') hasUpper = true;
            else if (c >= '0' && c <= '9') hasDigit = true;
            else if (c == ' ' || c == '/') hasBad = true;
        }
        boolean ok = s.length() >= 8 && hasUpper && hasDigit && !hasBad
                && !(s.charAt(0) >= '0' && s.charAt(0) <= '9');
        System.out.println(ok ? "Valid" : "Invalid");
    }
}
