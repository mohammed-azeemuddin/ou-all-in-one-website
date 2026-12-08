import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";

        // First pass: count every character.
        Map<Character, Integer> count = new HashMap<>();
        for (char ch : s.toCharArray()) count.merge(ch, 1, Integer::sum);

        // Second pass: the first character with count 1 is the answer.
        for (char ch : s.toCharArray()) {
            if (count.get(ch) == 1) {
                System.out.println(ch);
                return;
            }
        }
        System.out.println(-1);
    }
}
