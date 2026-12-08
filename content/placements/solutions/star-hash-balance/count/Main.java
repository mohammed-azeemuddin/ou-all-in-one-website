import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int balance = 0;
        for (char c : s.toCharArray()) {
            if (c == '*') balance++;
            else if (c == '#') balance--;
        }
        System.out.println(balance);
    }
}
