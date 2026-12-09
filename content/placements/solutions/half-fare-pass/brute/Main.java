import java.util.*;

public class Main {
    static int n;
    static long m, h, c;
    static long[] pay, fare;

    // buyDay = -1 means never buy. Returns the final money, or -1 if it ever goes below 0.
    static long simulate(int buyDay) {
        long money = m;
        for (int i = 0; i < n; i++) {
            long f = fare[i];
            if (i == buyDay) money -= c;
            if (buyDay != -1 && i >= buyDay) f = (f + 1) / 2;
            money += pay[i] - h - f;
            if (money < 0) return -1;
        }
        return money;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        m = sc.nextLong();
        h = sc.nextLong();
        c = sc.nextLong();
        pay = new long[n];
        fare = new long[n];
        for (int i = 0; i < n; i++) pay[i] = sc.nextLong();
        for (int i = 0; i < n; i++) fare[i] = sc.nextLong();
        long best = -1;
        for (int buy = -1; buy < n; buy++) best = Math.max(best, simulate(buy));
        System.out.println(best);
    }
}
