import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        StringBuilder s = new StringBuilder(sc.next());
        while (true) {
            // Find the first opening bracket that is directly followed by its own closing bracket.
            int found = -1;
            for (int i = 0; i + 1 < s.length(); i++) {
                if (isPair(s.charAt(i), s.charAt(i + 1))) { found = i; break; }
            }
            if (found == -1) break;        // stuck: nothing more can be deleted
            s.delete(found, found + 2);    // delete the pair and start again
        }
        System.out.println(s.length() == 0 ? "YES" : "NO");
    }

    static boolean isPair(char a, char b) {
        return (a == '(' && b == ')') || (a == '[' && b == ']') || (a == '{' && b == '}');
    }
}
