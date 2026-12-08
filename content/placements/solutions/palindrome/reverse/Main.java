import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.nextLine().trim().toLowerCase();            // ignore case
        String rev = new StringBuilder(s).reverse().toString();  // a copy in reverse order
        System.out.println(s.equals(rev) ? "YES" : "NO");
    }
}
