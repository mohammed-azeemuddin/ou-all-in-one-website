import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String[] words = sc.nextLine().trim().split("\\s+");   // split on any run of spaces
        StringBuilder out = new StringBuilder();
        for (int i = words.length - 1; i >= 0; i--) {          // from the last word to the first
            out.append(words[i]);
            if (i > 0) out.append(' ');
        }
        System.out.println(out);
    }
}
