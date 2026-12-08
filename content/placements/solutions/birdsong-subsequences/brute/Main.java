import java.util.*;

public class Main {
    static final long MOD = 1000000007L;
    static String s;
    static int n, m, g;

    // note `last` was just recorded as note number `picked`; count every way to finish
    static long countFrom(int last, int picked) {
        if (picked == m) return 1;
        long total = 0;
        for (int p = last + 1; p < n; p++) {
            if (p - last - 1 > g) break;                  // skipped too many notes
            if (s.charAt(p) != s.charAt(last))            // two recorded notes in a row must differ
                total = (total + countFrom(p, picked + 1)) % MOD;
        }
        return total;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        s = sc.next();
        m = sc.nextInt();
        g = sc.nextInt();
        n = s.length();
        long answer = 0;
        for (int i = 0; i < n; i++)                       // try every note as the first recorded one
            answer = (answer + countFrom(i, 1)) % MOD;
        System.out.println(answer);
    }
}
