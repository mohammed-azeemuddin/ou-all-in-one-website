import java.util.*;
import java.math.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();

        // Add price × quantity as each item is read; nothing else needs to be kept.
        double total = 0.0;
        for (int i = 0; i < n; i++) {
            sc.next();                                   // the name is not needed
            double price = Double.parseDouble(sc.next());
            double qty = Double.parseDouble(sc.next());
            total += price * qty;
        }

        // Round the exact value to 2 places, halves to even, the same way Python and C++ print it.
        System.out.println(new BigDecimal(total / n).setScale(2, RoundingMode.HALF_EVEN).toPlainString());
    }
}
