import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";

        boolean longEnough = s.length() >= 8;

        boolean hasUpper = false;
        for (char c : s.toCharArray()) if (c >= 'A' && c <= 'Z') hasUpper = true;

        boolean hasDigit = false;
        for (char c : s.toCharArray()) if (c >= '0' && c <= '9') hasDigit = true;

        boolean noBad = true;
        for (char c : s.toCharArray()) if (c == ' ' || c == '/') noBad = false;

        boolean startsOk = !s.isEmpty() && !(s.charAt(0) >= '0' && s.charAt(0) <= '9');

        boolean ok = longEnough && hasUpper && hasDigit && noBad && startsOk;
        System.out.println(ok ? "Valid" : "Invalid");
    }
}
