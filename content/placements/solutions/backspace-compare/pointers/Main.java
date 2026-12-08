import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = sc.next();
        String b = sc.next();
        int i = a.length() - 1, j = b.length() - 1;
        boolean same = true;
        while (true) {
            i = prevKept(a, i);
            j = prevKept(b, j);
            if (i < 0 || j < 0) { same = (i < 0 && j < 0); break; }   // both must run out together
            if (a.charAt(i) != b.charAt(j)) { same = false; break; }
            i--; j--;
        }
        System.out.println(same ? "YES" : "NO");
    }

    // Move i left to the next letter that is not deleted by a later #; -1 if none.
    static int prevKept(String s, int i) {
        int skip = 0;
        while (i >= 0) {
            if (s.charAt(i) == '#') skip++;
            else if (skip > 0) skip--;
            else return i;
            i--;
        }
        return -1;
    }
}
