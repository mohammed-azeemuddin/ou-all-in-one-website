import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String s = sc.hasNextLine() ? sc.nextLine() : "";
        char[] chars = s.toCharArray();     // Java strings cannot be changed, so use a char array
        // swap the two ends and move both pointers towards the middle
        int left = 0, right = chars.length - 1;
        while (left < right) {
            char t = chars[left];
            chars[left] = chars[right];
            chars[right] = t;
            left++;
            right--;
        }
        System.out.println(new String(chars));
    }
}
