import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int count = Long.bitCount(n);                    // number of 1 bits
        int low = Long.numberOfTrailingZeros(n);         // zeros below the lowest 1
        int high = 63 - Long.numberOfLeadingZeros(n);    // 63 minus the zeros above the highest 1
        System.out.println(count + "#" + low + "#" + high);
    }
}
