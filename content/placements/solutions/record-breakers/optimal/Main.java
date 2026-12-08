import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long best = sc.nextLong();      // the first value is always a record
        int count = 1;
        for (int i = 1; i < n; i++) {
            long x = sc.nextLong();
            if (x > best) {             // strictly bigger than everything before it
                count++;
                best = x;
            }
        }
        System.out.println(count);
    }
}
