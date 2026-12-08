import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int diff = 0;                    // odd count minus even count so far
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            if (x % 2 != 0) diff++;      // odd
            else diff--;                 // even
        }
        System.out.println(diff);
    }
}
