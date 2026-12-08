import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String paragraph = sc.hasNextLine() ? sc.nextLine() : "";
        // Cut at every . ? or ! to get the sentences, then count the words in each.
        String[] sentences = paragraph.split("[.?!]");
        int best = 0;
        for (String sentence : sentences) {
            String t = sentence.trim();
            int words = t.isEmpty() ? 0 : t.split("\\s+").length;
            best = Math.max(best, words);
        }
        System.out.println(best);
    }
}
