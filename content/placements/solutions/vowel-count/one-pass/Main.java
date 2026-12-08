import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.nextLine();
        Set<Character> vowels = new HashSet<>(Arrays.asList('a', 'e', 'i', 'o', 'u'));
        int count = 0;
        for (int i = 0; i < s.length(); i++)
            if (vowels.contains(Character.toLowerCase(s.charAt(i)))) count++;   // is it a vowel?
        System.out.println(count);
    }
}
