import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        char d = sc.next().charAt(0);
        int remove = -1;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == d) {
                remove = i;                                              // remember the last copy seen so far
                if (i + 1 < s.length() && s.charAt(i + 1) > d) break;   // a bigger digit moves left: best choice
            }
        }
        System.out.println(s.substring(0, remove) + s.substring(remove + 1));
    }
}
