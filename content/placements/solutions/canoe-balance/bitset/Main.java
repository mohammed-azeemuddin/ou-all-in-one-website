import java.math.BigInteger;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        Map<Integer, List<Integer>> families = new TreeMap<>();
        int total = 0;
        for (int i = 0; i < n; i++) {
            int f = sc.nextInt(), w = sc.nextInt();
            families.computeIfAbsent(f, k -> new ArrayList<>()).add(w);
            total += w;
        }
        BigInteger reach = BigInteger.ONE;          // bit f is 1 if the front can weigh exactly f
        for (List<Integer> ws : families.values()) {
            BigInteger next = reach;                // nobody from this family in front
            for (int w : ws) next = next.or(reach.shiftLeft(w));   // one member: weights move up by w
            reach = next;
        }
        int best = total;
        for (int f = 0; f <= total; f++)
            if (reach.testBit(f)) best = Math.min(best, Math.abs(total - 2 * f));
        System.out.println(best);
    }
}
