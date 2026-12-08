import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine().trim() : "";
        int n = s.length();
        // For each character from the left, count how often it appears in the whole string.
        for (int i = 0; i < n; i++) {
            int times = 0;
            for (int j = 0; j < n; j++)
                if (s.charAt(j) == s.charAt(i)) times++;
            if (times == 1) {
                System.out.println(s.charAt(i));
                return;
            }
        }
        System.out.println(-1);
    }
}
