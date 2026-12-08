import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int h = sc.nextInt();
        long[] board = new long[h], leave = new long[h];
        for (int i = 0; i < h; i++) board[i] = sc.nextLong();
        for (int i = 0; i < h; i++) leave[i] = sc.nextLong();

        long peak = 0;
        for (int hour = 0; hour < h; hour++) {
            // Guests after this hour = all boarders so far - all leavers so far.
            long onBoard = 0;
            for (int k = 0; k <= hour; k++) onBoard += board[k] - leave[k];
            peak = Math.max(peak, onBoard);
        }
        System.out.println(peak);
    }
}
