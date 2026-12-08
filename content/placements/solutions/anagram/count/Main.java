import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase();
        String b = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase();

        // Add 1 for each letter of a and take 1 away for each letter of b (spaces ignored).
        Map<Character, Integer> count = new HashMap<>();
        for (char ch : a.toCharArray()) if (ch != ' ') count.merge(ch, 1, Integer::sum);
        for (char ch : b.toCharArray()) if (ch != ' ') count.merge(ch, -1, Integer::sum);

        // Anagrams only if every letter ends back at 0.
        boolean ok = true;
        for (int v : count.values()) if (v != 0) ok = false;
        System.out.println(ok ? "YES" : "NO");
    }
}
