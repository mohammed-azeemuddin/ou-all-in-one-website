import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long a = 1, b = 1, total = 0, last = 0;    // a = current term, b = the next one
        for (int i = 0; i < n; i++) {
            total += a;
            last = a;
            long next = a + b;                     // step forward one term
            a = b;
            b = next;
        }
        System.out.println(last + " " + total);
    }
}
