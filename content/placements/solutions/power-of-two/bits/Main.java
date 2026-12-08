import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        // A power of two has exactly one 1 bit, and n - 1 clears it.
        System.out.println((n & (n - 1)) == 0 ? "YES" : "NO");
    }
}
