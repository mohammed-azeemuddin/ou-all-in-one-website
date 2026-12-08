import java.util.*;

public class Main {
    static boolean isLeap(int y) { return (y % 4 == 0 && y % 100 != 0) || y % 400 == 0; }

    static int daysIn(int m, int y) {
        if (m == 2) return isLeap(y) ? 29 : 28;
        if (m == 4 || m == 6 || m == 9 || m == 11) return 30;
        return 31;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        String[] parts = sc.next().split("\\.");
        int d = Integer.parseInt(parts[0]), m = Integer.parseInt(parts[1]), y = Integer.parseInt(parts[2]);
        int n = sc.nextInt();

        // Turn the calendar one day at a time, n times.
        for (int i = 0; i < n; i++) {
            d++;
            if (d > daysIn(m, y)) {        // past the end of the month
                d = 1;
                if (++m > 12) { m = 1; y++; }
            }
        }
        System.out.println(String.format("%02d.%02d.%04d", d, m, y));
    }
}
