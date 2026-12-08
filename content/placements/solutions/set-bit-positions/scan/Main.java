import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int count = 0, low = -1, high = -1;
        for (int pos = 0; n > 0; pos++) {
            if (n % 2 == 1) {              // the bit at this position is 1
                count++;
                if (low == -1) low = pos;  // the first 1 from the right
                high = pos;                // the latest 1 seen so far
            }
            n /= 2;                        // move to the next bit
        }
        System.out.println(count + "#" + low + "#" + high);
    }
}
