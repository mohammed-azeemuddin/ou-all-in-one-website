import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long V = sc.nextLong(), W = sc.nextLong();
        for (long four = 0; four <= V; four++) {    // try every possible number of four-wheelers
            long two = V - four;
            if (2 * two + 4 * four == W) {          // do the wheels add up?
                System.out.println(two + " " + four);
                return;
            }
        }
        System.out.println("INVALID");
    }
}
