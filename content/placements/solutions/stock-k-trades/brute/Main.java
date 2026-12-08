import java.util.*;

public class Main {
    static int n, k;
    static int[] price;

    // Most extra money from day i on, with j trades left (a trade is counted when we buy).
    static long best(int i, int j, boolean holding) {
        if (i == n || (j == 0 && !holding)) return 0;
        long wait = best(i + 1, j, holding);
        long act;
        if (holding) act = price[i] + best(i + 1, j, false);   // sell today
        else act = -price[i] + best(i + 1, j - 1, true);       // buy today
        return Math.max(wait, act);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        n = sc.nextInt();
        k = sc.nextInt();
        price = new int[n];
        for (int i = 0; i < n; i++) price[i] = sc.nextInt();
        System.out.println(best(0, k, false));
    }
}
