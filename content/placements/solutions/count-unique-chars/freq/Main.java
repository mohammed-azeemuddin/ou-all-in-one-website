import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        // one pass: how many times does each character appear?
        Map<Character, Integer> freq = new HashMap<>();
        for (char ch : s.toCharArray()) freq.put(ch, freq.getOrDefault(ch, 0) + 1);
        // the answer is the number of characters seen exactly once
        int answer = 0;
        for (int count : freq.values())
            if (count == 1) answer++;
        System.out.println(answer);
    }
}
