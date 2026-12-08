import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        // Double p until it reaches or passes N (N <= 10^18 < 2^60, so no overflow).
        long p = 1;
        while (p < n) p *= 2;
        System.out.println(p == n ? "YES" : "NO");
    }
}
