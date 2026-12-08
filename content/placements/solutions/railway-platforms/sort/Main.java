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
        // Each event is stored as time * 2 + kind (kind 0 = arrival, 1 = departure),
        // so sorting the numbers puts arrivals before departures at the same minute.
        long[] events = new long[2 * n];
        for (int i = 0; i < n; i++) {
            events[2 * i] = minutes(sc.next()) * 2L;
            events[2 * i + 1] = minutes(sc.next()) * 2L + 1;
        }
        Arrays.sort(events);

        int present = 0, best = 0;
        for (long e : events) {
            if (e % 2 == 0) best = Math.max(best, ++present);
            else present--;
        }
        System.out.println(best);
    }
}
