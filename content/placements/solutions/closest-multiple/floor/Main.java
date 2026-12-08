import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long x = sc.nextLong();
        long y = sc.nextLong();
        long lo = Math.floorDiv(x, y) * y;        // rounds down, also for negative x
        long hi = lo + y;
        System.out.println(hi - x <= x - lo ? hi : lo);   // a tie goes to the larger one
    }
}
