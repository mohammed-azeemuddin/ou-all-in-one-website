import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long x = sc.nextLong();
        long y = sc.nextLong();
        for (long d = 0;; d++) {
            if ((x + d) % y == 0) { System.out.println(x + d); break; }   // the larger side first: it wins a tie
            if ((x - d) % y == 0) { System.out.println(x - d); break; }
        }
    }
}
