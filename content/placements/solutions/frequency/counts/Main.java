import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int[] count = new int[26];                 // count[k] = how many times letter k ('a' + k) appears
        StringBuilder order = new StringBuilder(); // letters in order of first appearance
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (++count[ch - 'a'] == 1) order.append(ch);   // first time we see this letter
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < order.length(); i++) {
            char ch = order.charAt(i);
            if (i > 0) out.append(' ');
            out.append(ch).append(count[ch - 'a']);
        }
        System.out.println(out);
    }
}
