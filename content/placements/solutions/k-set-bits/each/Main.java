import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        int count = 0;
        for (int x = 0; x < n; x++) {
            int ones = 0;
            for (int y = x; y > 0; y >>= 1) ones += y & 1;   // add the last bit, then drop it
            if (ones == k) count++;
        }
        System.out.println(count);
    }
}
