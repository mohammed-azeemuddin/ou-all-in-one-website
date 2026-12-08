import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();

        // Odd position: the natural number (n + 1) / 2. Even position: (n / 2) squared.
        if (n % 2 == 1) System.out.println((n + 1) / 2);
        else System.out.println((n / 2) * (n / 2));   // up to 2.5 × 10^17, fits in long
    }
}
