import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long k = sc.nextLong();
        sc.nextLine();                                     // finish the first line
        String message = sc.hasNextLine() ? sc.nextLine() : "";
        int letterShift = (int) (k % 26), digitShift = (int) (k % 10);   // a full cycle changes nothing
        StringBuilder out = new StringBuilder();
        for (char ch : message.toCharArray()) {
            if (ch >= 'a' && ch <= 'z') out.append((char) ('a' + (ch - 'a' + letterShift) % 26));
            else if (ch >= 'A' && ch <= 'Z') out.append((char) ('A' + (ch - 'A' + letterShift) % 26));
            else if (ch >= '0' && ch <= '9') out.append((char) ('0' + (ch - '0' + digitShift) % 10));
            else out.append(ch);                           // other characters stay the same
        }
        System.out.println(out);
    }
}
