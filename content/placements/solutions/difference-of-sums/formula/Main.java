import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        long m = sc.nextLong();
        long total = m * (m + 1) / 2;             // 1 + 2 + ... + m
        long k = m / n;                           // how many multiples of n are in 1..m
        long divisible = n * k * (k + 1) / 2;     // n + 2n + ... + kn
        long others = total - divisible;
        System.out.println(Math.abs(divisible - others));
    }
}
