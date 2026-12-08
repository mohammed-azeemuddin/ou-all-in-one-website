import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        int n = s.length(), answer = 0;
        for (int i = 0; i < n; i++) {
            // count how many times s[i] appears, scanning the whole string
            int count = 0;
            for (int j = 0; j < n; j++) {
                if (s.charAt(j) == s.charAt(i)) {
                    count++;
                    if (count > 1) break;   // a second copy: s[i] is repeated, stop early
                }
            }
            if (count == 1) answer++;
        }
        System.out.println(answer);
    }
}
