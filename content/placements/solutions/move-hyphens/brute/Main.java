import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        char[] s = (sc.hasNextLine() ? sc.nextLine() : "").toCharArray();

        // Each time a hyphen is found, slide everything before it one place right
        // and put the hyphen at the very front.
        for (int i = 0; i < s.length; i++) {
            if (s[i] == '-') {
                for (int j = i; j > 0; j--) s[j] = s[j - 1];
                s[0] = '-';
            }
        }
        System.out.println(new String(s));
    }
}
