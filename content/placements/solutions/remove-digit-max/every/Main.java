import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        char d = sc.next().charAt(0);
        String best = "";
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == d) {
                String candidate = s.substring(0, i) + s.substring(i + 1);   // the number without this copy of d
                if (candidate.compareTo(best) > 0) best = candidate;         // same length, so text order = number order
            }
        }
        System.out.println(best);
    }
}
