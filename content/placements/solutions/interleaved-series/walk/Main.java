import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();

        // Write the mixed series term by term until we reach position n.
        long nat = 0, sq = 0, term = 0;
        for (long pos = 1; pos <= n; pos++) {
            if (pos % 2 == 1) { nat++; term = nat; }   // odd positions: natural numbers
            else { sq++; term = sq * sq; }             // even positions: squares
        }
        System.out.println(term);
    }
}
