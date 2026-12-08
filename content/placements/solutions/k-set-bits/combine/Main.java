import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        int BITS = 21;                           // n <= 10^6 < 2^20

        // Pascal's triangle: C[a][b] = ways to choose b of a bits.
        long[][] C = new long[BITS + 1][BITS + 1];
        for (int a = 0; a <= BITS; a++) {
            C[a][0] = 1;
            for (int b = 1; b <= a; b++) C[a][b] = C[a - 1][b - 1] + C[a - 1][b];
        }

        long count = 0;
        int ones = 0;                            // 1 bits of n above the current bit
        for (int i = BITS - 1; i >= 0; i--) {
            if (((n >> i) & 1) == 1) {
                // copy n above bit i, put 0 at bit i, choose the rest of the 1s among the i lower bits
                int need = k - ones;
                if (need >= 0 && need <= i) count += C[i][need];
                ones++;
            }
        }
        System.out.println(count);
    }
}
