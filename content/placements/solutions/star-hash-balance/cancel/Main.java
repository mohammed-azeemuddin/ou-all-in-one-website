import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        StringBuilder s = new StringBuilder(sc.next());
        // While both kinds are present, remove one * and one # together.
        while (true) {
            int star = s.indexOf("*"), hash = s.indexOf("#");
            if (star == -1 || hash == -1) break;
            s.deleteCharAt(Math.max(star, hash));   // delete the later one first so the other position stays valid
            s.deleteCharAt(Math.min(star, hash));
        }
        // Only one kind (or nothing) is left now.
        int left = s.length();
        System.out.println(left > 0 && s.charAt(0) == '#' ? -left : left);
    }
}
