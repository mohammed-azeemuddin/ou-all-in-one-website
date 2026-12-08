import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next();
        String b = sc.next();
        System.out.println(finalText(a).equals(finalText(b)) ? "YES" : "NO");
    }

    static String finalText(String typed) {
        StringBuilder st = new StringBuilder();   // used as a stack at its end
        for (char ch : typed.toCharArray()) {
            if (ch == '#') {
                if (st.length() > 0) st.deleteCharAt(st.length() - 1);   // backspace removes the last letter
            } else {
                st.append(ch);
            }
        }
        return st.toString();
    }
}
