import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        String bits = Long.toBinaryString(n);          // e.g. 10 -> "1010"
        StringBuilder flipped = new StringBuilder();
        for (char c : bits.toCharArray()) flipped.append(c == '1' ? '0' : '1');
        System.out.println(Long.parseLong(flipped.toString(), 2));   // read it back as binary
    }
}
