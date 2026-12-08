import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long first = 0, middle = 0, third = 0;
        int count = 0;
        for (int i = 0; i < n; i++) {
            // slide the window: drop the oldest number, read the new one
            first = middle;
            middle = third;
            third = sc.nextLong();
            if (i >= 2 && first + third == middle) count++;
        }
        System.out.println(count);
    }
}
