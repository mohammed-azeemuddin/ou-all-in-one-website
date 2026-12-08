import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        boolean prevOdd = sc.nextLong() % 2 != 0;   // was the previous number written in green?
        int switches = 0;
        for (int i = 1; i < n; i++) {
            boolean odd = sc.nextLong() % 2 != 0;
            if (prevOdd && !odd) switches++;        // green to red
            prevOdd = odd;
        }
        System.out.println(switches);
    }
}
