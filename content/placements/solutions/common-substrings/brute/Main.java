import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next(), b = sc.next();
        int n = a.length(), m = b.length();

        long total = 0;
        for (int i = 0; i < n; i++) {            // every start in A
            for (int j = 0; j < m; j++) {        // every start in B
                int length = 0;
                // grow the two pieces together while their letters match;
                // every length we reach is one more equal pair
                while (i + length < n && j + length < m && a.charAt(i + length) == b.charAt(j + length)) {
                    length++;
                    total++;
                }
            }
        }
        System.out.println(total);
    }
}
