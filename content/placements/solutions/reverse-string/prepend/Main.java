import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        String result = "";
        for (char ch : s.toCharArray())
            result = ch + result;    // put each character in front: a new string is built every time
        System.out.println(result);
    }
}
