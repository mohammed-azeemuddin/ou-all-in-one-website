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

        // While n goes past the end of this month, jump to the 1st of the next month.
        while (d + n > daysIn(m, y)) {
            n -= daysIn(m, y) - d + 1;     // days used to reach the 1st of next month
            d = 1;
            if (++m > 12) { m = 1; y++; }
        }
        d += n;                            // the rest fits inside this month
        System.out.println(String.format("%02d.%02d.%04d", d, m, y));
    }
}
