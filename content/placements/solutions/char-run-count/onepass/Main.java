import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length();
        StringBuilder out = new StringBuilder();
        int count = 1;                                  // length of the current run so far
        for (int i = 1; i <= n; i++) {
            if (i < n && s.charAt(i) == s.charAt(i - 1)) {
                count++;                                // the run goes on
            } else {
                out.append(s.charAt(i - 1)).append(count);   // the run ended at i - 1: write it out
                count = 1;
            }
        }
        System.out.println(out);
    }
}
