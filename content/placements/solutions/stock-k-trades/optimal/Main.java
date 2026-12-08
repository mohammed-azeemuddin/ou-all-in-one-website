import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        int k = sc.nextInt();
        long[] price = new long[n];
        for (int i = 0; i < n; i++) price[i] = sc.nextLong();

        final long NEG = Long.MIN_VALUE / 4;
        long[] buy = new long[k + 1];    // buy[j]: most money while holding a share in the j-th trade
        long[] sell = new long[k + 1];   // sell[j]: most money after finishing j trades
        Arrays.fill(buy, NEG);

        for (long x : price) {
            for (int j = 1; j <= k; j++) {
                buy[j] = Math.max(buy[j], sell[j - 1] - x);   // keep holding, or buy today
                sell[j] = Math.max(sell[j], buy[j] + x);      // keep the old result, or sell today
            }
        }
        System.out.println(sell[k]);
    }
}
