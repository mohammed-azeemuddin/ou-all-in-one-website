import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long c = sc.nextLong();
        // cnt[r] = how many stalls have price % 5 == r (r = 1..4).
        long[] cnt = new long[5];
        for (int i = 0; i < n; i++) cnt[sc.nextInt() % 5]++;

        long shortBy = -c;                                 // coins missing if every stall is paid exactly
        for (int r = 1; r <= 4; r++) shortBy += r * cnt[r];
        long k = Math.max(0, (shortBy + 4) / 5);           // stalls that must be paid with notes only
        // Take stalls with remainder 4 first (1 coin back), then 3, 2, 1.
        long change = 0;
        for (int r = 4; r >= 1; r--) {
            long take = Math.min(k, cnt[r]);
            change += take * (5 - r);
            k -= take;
        }
        System.out.println(change);
    }
}
