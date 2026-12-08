import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();

        // How many times each letter appears.
        int[] count = new int[26];
        for (char ch : s.toCharArray()) count[ch - 'a']++;

        // Try every number of pieces k from the largest down; k must divide every count.
        for (int k = s.length(); k >= 1; k--) {
            boolean ok = true;
            for (int c = 0; c < 26; c++)
                if (count[c] % k != 0) { ok = false; break; }
            if (ok) { System.out.println(k); break; }
        }
    }
}
