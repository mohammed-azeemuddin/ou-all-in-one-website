import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.nextLine().trim();
        int i = 0, j = s.length() - 1;        // one index at each end
        boolean ok = true;
        while (i < j) {
            if (Character.toLowerCase(s.charAt(i)) != Character.toLowerCase(s.charAt(j))) {
                ok = false;                   // mismatch: no need to look further
                break;
            }
            i++;
            j--;
        }
        System.out.println(ok ? "YES" : "NO");
    }
}
