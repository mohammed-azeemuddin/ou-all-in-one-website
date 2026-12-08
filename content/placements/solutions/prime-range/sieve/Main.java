import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int L = sc.nextInt(), R = sc.nextInt();
        // Sieve of Eratosthenes up to R: composite[x] becomes true for every non-prime.
        boolean[] composite = new boolean[R + 1];
        composite[0] = true;
        if (R >= 1) composite[1] = true;
        for (long p = 2; p * p <= R; p++)
            if (!composite[(int) p])
                for (long m = p * p; m <= R; m += p)    // cross out the multiples of p
                    composite[(int) m] = true;
        StringBuilder out = new StringBuilder();
        for (int x = L; x <= R; x++)
            if (!composite[x]) out.append(out.length() == 0 ? "" : " ").append(x);
        System.out.println(out.length() == 0 ? "-1" : out.toString());
    }
}
