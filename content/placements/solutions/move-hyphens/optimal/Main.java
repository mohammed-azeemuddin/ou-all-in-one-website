import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";

        // One pass: count the hyphens and collect the other characters in order.
        int hyphens = 0;
        StringBuilder others = new StringBuilder();
        for (char ch : s.toCharArray()) {
            if (ch == '-') hyphens++;
            else others.append(ch);
        }
        System.out.println("-".repeat(hyphens) + others);
    }
}
