import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        StringBuilder done = new StringBuilder();   // characters already counted, in order of first appearance
        List<String> parts = new ArrayList<>();
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (done.indexOf(String.valueOf(ch)) >= 0) continue;   // already counted
            done.append(ch);
            int count = 0;
            for (int k = 0; k < s.length(); k++)    // scan the whole word again to count ch
                if (s.charAt(k) == ch) count++;
            parts.add("" + ch + count);
        }
        System.out.println(String.join(" ", parts));
    }
}
