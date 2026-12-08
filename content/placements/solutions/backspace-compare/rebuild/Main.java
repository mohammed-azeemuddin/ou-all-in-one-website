import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next();
        String b = sc.next();
        System.out.println(retype(a).equals(retype(b)) ? "YES" : "NO");
    }

    static String retype(String typed) {
        String text = "";
        for (char ch : typed.toCharArray()) {
            if (ch == '#') {
                if (!text.isEmpty()) text = text.substring(0, text.length() - 1);   // copy without the last letter
            } else {
                text = text + ch;                                                  // copy with the new letter
            }
        }
        return text;
    }
}
