import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[][] players = new long[n][2];
        for (int i = 0; i < n; i++) players[i][0] = sc.nextLong();
        for (int i = 0; i < n; i++) players[i][1] = sc.nextLong();
        Arrays.sort(players, (a, b) -> Long.compare(a[0], b[0]));   // weakest first

        long used = 0;   // credits that are really spent from what players already own
        long wins = 0;   // wins handed out so far
        for (int i = 0; i < n; i++) {
            long c = players[i][1], lossUse, spare;
            if (i < n - 1) {
                lossUse = Math.min(c, 1);          // loses exactly one match: 1 credit
                spare = Math.max(c - 1, 0);        // credits left for winning matches
            } else {
                lossUse = 0;                       // the strongest never loses
                spare = c;
            }
            // the i weaker players give only i - 1 wins among themselves, so i - wins are still open
            long w = Math.min(spare, i - wins);
            wins += w;
            used += lossUse + w;
        }
        System.out.println(2L * (n - 1) - used);   // every match uses 2 credits in total
    }
}
