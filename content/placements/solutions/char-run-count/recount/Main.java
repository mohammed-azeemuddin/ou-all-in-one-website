import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            // count how far s[i] repeats, starting at i (this is redone inside every run)
            int j = i;
            while (j < n && s.charAt(j) == s.charAt(i)) j++;
            if (i == 0 || s.charAt(i) != s.charAt(i - 1))   // only the start of a run is written out
                out.append(s.charAt(i)).append(j - i);
        }
        System.out.println(out);
    }
}
