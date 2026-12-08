import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next(), b = sc.next();
        int m = b.length();
        // Row i of the table only needs row i - 1, so keep just two rows.
        int[] prev = new int[m + 1], cur = new int[m + 1];
        for (int i = 0; i < a.length(); i++) {
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i) == b.charAt(j - 1)) cur[j] = prev[j - 1] + 1;   // match: extend
                else cur[j] = Math.max(prev[j], cur[j - 1]);                  // drop a character
            }
            int[] t = prev; prev = cur; cur = t;                              // this row becomes the previous one
        }
        System.out.println(prev[m]);
    }
}
