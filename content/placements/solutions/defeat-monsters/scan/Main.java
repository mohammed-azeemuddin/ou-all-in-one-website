import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long e = sc.nextLong();               // points can grow past 2^31
        long[] power = new long[n], bonus = new long[n];
        for (int i = 0; i < n; i++) power[i] = sc.nextLong();
        for (int i = 0; i < n; i++) bonus[i] = sc.nextLong();

        boolean[] fought = new boolean[n];
        int count = 0;
        while (true) {
            // find the weakest monster not fought yet
            int weakest = -1;
            for (int i = 0; i < n; i++)
                if (!fought[i] && (weakest == -1 || power[i] < power[weakest])) weakest = i;
            if (weakest == -1 || e < power[weakest]) break;   // none left, or even the weakest is too strong
            fought[weakest] = true;
            e += bonus[weakest];
            count++;
        }
        System.out.println(count);
    }
}
