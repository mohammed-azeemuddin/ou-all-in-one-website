import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        long m = sc.nextLong();
        long divisible = 0, others = 0;    // the sums can pass 2^31, so use long
        for (long x = 1; x <= m; x++) {
            if (x % n == 0) divisible += x;
            else others += x;
        }
        System.out.println(Math.abs(divisible - others));
    }
}
