import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase().replace(" ", "");
        String b = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase().replace(" ", "");

        // For every letter of a, find one matching letter in b and cross it out.
        boolean[] used = new boolean[b.length()];
        boolean ok = a.length() == b.length();
        for (int i = 0; ok && i < a.length(); i++) {
            boolean found = false;
            for (int j = 0; j < b.length(); j++) {
                if (!used[j] && b.charAt(j) == a.charAt(i)) { used[j] = true; found = true; break; }
            }
            if (!found) ok = false;
        }
        System.out.println(ok ? "YES" : "NO");
    }
}
