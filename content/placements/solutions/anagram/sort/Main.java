import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String a = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase().replace(" ", "");
        String b = (sc.hasNextLine() ? sc.nextLine() : "").toLowerCase().replace(" ", "");

        // Anagrams have the same letters, so sorting both gives the same string.
        char[] x = a.toCharArray(), y = b.toCharArray();
        Arrays.sort(x);
        Arrays.sort(y);
        System.out.println(Arrays.equals(x, y) ? "YES" : "NO");
    }
}
