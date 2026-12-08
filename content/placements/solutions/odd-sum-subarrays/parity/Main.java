import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long odd = 0, even = 1;                  // prefix sums seen so far; the empty prefix (0) is even
        long s = 0, count = 0;
        for (int i = 0; i < n; i++) {
            s += sc.nextLong();
            if (s % 2 != 0) {                    // -3 % 2 is -1, so test != 0
                count += even;                   // odd - even = odd
                odd++;
            } else {
                count += odd;                    // even - odd = odd
                even++;
            }
        }
        System.out.println(count);
    }
}
