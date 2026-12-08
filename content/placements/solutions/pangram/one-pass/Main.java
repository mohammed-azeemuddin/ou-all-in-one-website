import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        boolean[] ticked = new boolean[26];   // one box per letter
        int count = 0;                        // how many boxes are ticked
        for (char c : s.toCharArray()) {
            if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
            if (c >= 'a' && c <= 'z' && !ticked[c - 'a']) {
                ticked[c - 'a'] = true;
                count++;
            }
        }
        System.out.println(count == 26 ? "YES" : "NO");
    }
}
