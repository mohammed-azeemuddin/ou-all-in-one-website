import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String line = sc.nextLine().trim();
        String answer = "";
        for (String w : line.split("\\s+"))
            answer = answer.isEmpty() ? w : w + " " + answer;   // put the new word in front
        System.out.println(answer);
    }
}
