import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.next();
        ArrayDeque<Character> stack = new ArrayDeque<>();
        boolean ok = true;
        for (char ch : s.toCharArray()) {
            if (ch == '(' || ch == '[' || ch == '{') {
                stack.push(ch);
            } else {
                char want = (ch == ')') ? '(' : (ch == ']') ? '[' : '{';
                if (stack.isEmpty() || stack.pop() != want) { ok = false; break; }  // nothing to close, or the wrong type
            }
        }
        // Every opening bracket must have been closed.
        System.out.println(ok && stack.isEmpty() ? "YES" : "NO");
    }
}
