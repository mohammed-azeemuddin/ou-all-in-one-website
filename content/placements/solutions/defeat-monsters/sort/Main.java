import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long e = sc.nextLong();               // points can grow past 2^31
        long[][] monsters = new long[n][2];   // {power, bonus}
        for (int i = 0; i < n; i++) monsters[i][0] = sc.nextLong();
        for (int i = 0; i < n; i++) monsters[i][1] = sc.nextLong();

        Arrays.sort(monsters, (a, b) -> Long.compare(a[0], b[0]));   // weakest first
        int count = 0;
        for (long[] m : monsters) {
            if (e < m[0]) break;              // every monster after this is at least as strong
            e += m[1];
            count++;
        }
        System.out.println(count);
    }
}
