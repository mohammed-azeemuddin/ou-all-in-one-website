import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++)              // row i
            for (int j = 1; j <= i; j++)          // numbers 1 to i
                System.out.print(j + (j < i ? " " : "\n"));
    }
}
