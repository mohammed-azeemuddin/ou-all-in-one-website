import java.util.*;
import java.math.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();

        // Store every item first: name, price and quantity.
        String[] names = new String[n];
        double[] prices = new double[n], qtys = new double[n];
        for (int i = 0; i < n; i++) {
            names[i] = sc.next();
            prices[i] = Double.parseDouble(sc.next());
            qtys[i] = Double.parseDouble(sc.next());
        }

        // Then add up price × quantity for every item.
        double total = 0.0;
        for (int i = 0; i < n; i++) total += prices[i] * qtys[i];

        // Round the exact value to 2 places, halves to even, the same way Python and C++ print it.
        System.out.println(new BigDecimal(total / n).setScale(2, RoundingMode.HALF_EVEN).toPlainString());
    }
}
