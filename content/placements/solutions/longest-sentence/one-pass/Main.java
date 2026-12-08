import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String paragraph = sc.hasNextLine() ? sc.nextLine() : "";
        int best = 0, words = 0;   // words in the current sentence
        boolean inWord = false;    // are we in the middle of a word?
        for (char c : paragraph.toCharArray()) {
            if (c == '.' || c == '?' || c == '!') {
                best = Math.max(best, words);   // the sentence ends here
                words = 0;
                inWord = false;
            } else if (Character.isWhitespace(c)) {
                inWord = false;
            } else if (!inWord) {
                words++;                        // a new word starts
                inWord = true;
            }
        }
        best = Math.max(best, words);           // a last sentence with no full stop
        System.out.println(best);
    }
}
