import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[][] m = new long[n][n];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++) m[i][j] = sc.nextLong();
        long total = 0;
        for (int i = 0; i < n; i++)
            total += m[i][i] + m[i][n - 1 - i];  // the two diagonal cells of row i
        if (n % 2 == 1) total -= m[n / 2][n / 2]; // the centre was added twice
        System.out.println(total);
    }
}
