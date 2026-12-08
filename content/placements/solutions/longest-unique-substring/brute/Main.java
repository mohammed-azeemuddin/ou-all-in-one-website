import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length(), best = 0;
        // Try every substring s[i..j] and check it for a repeated character.
        for (int i = 0; i < n; i++) {
            for (int j = i; j < n; j++) {
                HashSet<Character> seen = new HashSet<>();
                for (int k = i; k <= j; k++) seen.add(s.charAt(k));
                if (seen.size() == j - i + 1) best = Math.max(best, j - i + 1);
            }
        }
        System.out.println(best);
    }
}
