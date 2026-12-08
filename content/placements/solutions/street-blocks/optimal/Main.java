import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        int r = sc.nextInt();

        // R blocks of 2+ houses need 2R houses; two or more blocks need two colours.
        if (2L * r > n || (r > 1 && k < 2)) {
            System.out.println(-1);
            return;
        }
        StringBuilder sb = new StringBuilder();
        int first = n - 2 * (r - 1);              // the first block takes every spare house
        for (int i = 0; i < first; i++) sb.append("1 ");
        for (int b = 1; b < r; b++) {             // every later block has exactly 2 houses
            int c = (b % 2 == 1) ? 2 : 1;
            sb.append(c).append(' ').append(c).append(' ');
        }
        System.out.println(sb.toString().trim());
    }
}
