import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine().toLowerCase() : "";
        String answer = "YES";
        // Search the whole line for each letter; one missing letter is enough for NO.
        for (char letter = 'a'; letter <= 'z'; letter++) {
            if (s.indexOf(letter) == -1) { answer = "NO"; break; }
        }
        System.out.println(answer);
    }
}
