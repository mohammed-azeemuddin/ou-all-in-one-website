import java.util.*;

public class Main {
    // "HH:MM" -> minutes since midnight
    static int minutes(String t) {
        return Integer.parseInt(t.substring(0, 2)) * 60 + Integer.parseInt(t.substring(3, 5));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // change[t]: how the number of trains present changes at minute t.
        int[] change = new int[1441];
        for (int i = 0; i < n; i++) {
            change[minutes(sc.next())]++;       // arrives at minute a
            change[minutes(sc.next()) + 1]--;   // gone from the minute after it leaves
        }

        int present = 0, best = 0;
        for (int t = 0; t < 1440; t++) {
            present += change[t];
            best = Math.max(best, present);
        }
        System.out.println(best);
    }
}
