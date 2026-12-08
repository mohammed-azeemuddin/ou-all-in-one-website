import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        int n = s.length(), best = 0;
        for (int i = 0; i < n; i++) {           // every start
            int balance = 0;                    // (number of 1s) - (number of 0s) in s[i..j]
            for (int j = i; j < n; j++) {       // every end, growing the substring
                balance += (s.charAt(j) == '1') ? 1 : -1;
                if (balance == 0) best = Math.max(best, j - i + 1);
            }
        }
        System.out.println(best);
    }
}
