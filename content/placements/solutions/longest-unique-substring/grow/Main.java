import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length(), best = 0;
        for (int i = 0; i < n; i++) {
            boolean[] seen = new boolean[65536];
            int len = 0;
            // Grow the substring from i until the next character is a repeat.
            for (int j = i; j < n; j++) {
                char c = s.charAt(j);
                if (seen[c]) break;
                seen[c] = true;
                len++;
            }
            best = Math.max(best, len);
        }
        System.out.println(best);
    }
}
