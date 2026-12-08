import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // Two neighbours pass the rule exactly when the next one has a higher highest bit.
        // level[g] = longest chain so far that ends with a number of bit length g (0 for the value 0).
        int[] level = new int[32];
        int answer = 0;
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            int g = 64 - Long.numberOfLeadingZeros(x);   // bit length
            int here = 1;
            for (int h = 0; h < g; h++) here = Math.max(here, level[h] + 1);
            level[g] = Math.max(level[g], here);
            answer = Math.max(answer, level[g]);
        }
        System.out.println(answer);
    }
}
