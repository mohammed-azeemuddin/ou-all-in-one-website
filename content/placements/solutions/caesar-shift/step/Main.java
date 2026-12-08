import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long k = sc.nextLong();
        sc.nextLine();                                     // finish the first line
        String message = sc.hasNextLine() ? sc.nextLine() : "";
        StringBuilder out = new StringBuilder();
        for (char ch : message.toCharArray()) {
            // Move the character forward one place at a time, K times.
            boolean move = (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
            if (move) {
                for (long step = 0; step < k; step++) {
                    if (ch == 'z') ch = 'a';
                    else if (ch == 'Z') ch = 'A';
                    else if (ch == '9') ch = '0';
                    else ch++;
                }
            }
            out.append(ch);
        }
        System.out.println(out);
    }
}
