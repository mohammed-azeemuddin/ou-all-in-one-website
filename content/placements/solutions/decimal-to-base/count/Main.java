import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long n = sc.nextLong();
        int b = sc.nextInt();
        String DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        ArrayList<Integer> digits = new ArrayList<>();
        digits.add(0);                            // the number 0 in base b, last digit at the end
        for (long step = 0; step < n; step++) {   // add 1, n times
            int i = digits.size() - 1;
            while (i >= 0 && digits.get(i) == b - 1) {
                digits.set(i, 0);                 // this digit rolls over, carry to the left
                i--;
            }
            if (i < 0) digits.add(0, 1);          // the carry made a new leading digit
            else digits.set(i, digits.get(i) + 1);
        }
        StringBuilder out = new StringBuilder();
        for (int d : digits) out.append(DIGITS.charAt(d));
        System.out.println(out);
    }
}
