import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.nextLine();
        String vowels = "aeiouAEIOU";
        int total = 0;
        for (char v : vowels.toCharArray())          // one full scan of the line for each vowel
            for (int i = 0; i < s.length(); i++)
                if (s.charAt(i) == v) total++;
        System.out.println(total);
    }
}
