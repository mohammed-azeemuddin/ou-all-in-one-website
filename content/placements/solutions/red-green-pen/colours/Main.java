import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        // G for odd numbers (green pen), R for even numbers (red pen)
        char[] colours = new char[n];
        for (int i = 0; i < n; i++) {
            long x = sc.nextLong();
            colours[i] = (x % 2 != 0) ? 'G' : 'R';
        }
        int switches = 0;
        for (int i = 1; i < n; i++)
            if (colours[i - 1] == 'G' && colours[i] == 'R') switches++;   // green to red
        System.out.println(switches);
    }
}
