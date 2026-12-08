import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        boolean prime = n > 1;                       // 1 is not prime
        for (long d = 2; prime && d < n; d++)        // try every divisor from 2 to n - 1
            if (n % d == 0) prime = false;
        System.out.println(prime ? "YES" : "NO");
    }
}
