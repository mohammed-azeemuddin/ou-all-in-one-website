import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next(), b = sc.next();
        int m = b.length();

        // prev[j] = length of the longest common piece ending at the previous letter of A and B[j - 1]
        int[] prev = new int[m + 1], cur = new int[m + 1];
        long total = 0;
        for (int i = 1; i <= a.length(); i++) {
            for (int j = 1; j <= m; j++) {
                if (a.charAt(i - 1) == b.charAt(j - 1)) {
                    cur[j] = prev[j - 1] + 1;    // extend the match that ends one letter earlier
                    total += cur[j];             // it gives cur[j] equal pairs ending here
                } else {
                    cur[j] = 0;
                }
            }
            int[] t = prev; prev = cur; cur = t;
        }
        System.out.println(total);
    }
}
