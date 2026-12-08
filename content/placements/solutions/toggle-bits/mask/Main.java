import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int length = 64 - Long.numberOfLeadingZeros(n);   // number of bits in n
        long mask = (1L << length) - 1;                   // all 1s, as many bits as n has
        System.out.println(n ^ mask);                     // XOR with 1 flips each bit
    }
}
