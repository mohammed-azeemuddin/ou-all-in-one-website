import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        boolean endsWith7 = s.charAt(s.length() - 1) == '7';
        int r = 0;
        for (char ch : s.toCharArray()) r = (r * 10 + (ch - '0')) % 7;   // long division by 7, from the left
        System.out.println(endsWith7 || r == 0 ? "Buzz" : "Not Buzz");
    }
}
