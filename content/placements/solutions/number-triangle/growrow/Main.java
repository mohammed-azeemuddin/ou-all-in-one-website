import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        StringBuilder row = new StringBuilder();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i > 1) row.append(' ');
            row.append(i);                        // row i = row i - 1 plus " i"
            out.append(row).append('\n');
        }
        System.out.print(out);
    }
}
