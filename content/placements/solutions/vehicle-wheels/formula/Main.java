import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        long V = sc.nextLong(), W = sc.nextLong();
        // If every vehicle had 2 wheels there would be 2V wheels.
        // Each four-wheeler adds 2 more, so four = (W - 2V) / 2.
        if (W % 2 == 1 || W < 2 * V || W > 4 * V) {
            System.out.println("INVALID");              // odd wheels, too few, or too many
        } else {
            long four = (W - 2 * V) / 2;
            System.out.println((V - four) + " " + four);
        }
    }
}
