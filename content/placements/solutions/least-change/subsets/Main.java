import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long c = sc.nextLong();
        List<Integer> rem = new ArrayList<>();      // stalls that a 5-rupee note can't pay exactly
        for (int i = 0; i < n; i++) {
            int p = sc.nextInt();
            if (p % 5 != 0) rem.add(p % 5);
        }
        int m = rem.size();
        long best = -1;
        // Try every set of stalls to pay with notes only: notes[i] = 1 means stall i gets change.
        // The sets are counted like a binary number, from 00...0 up to 11...1.
        int[] notes = new int[m];
        while (true) {
            long change = 0, coins = c;
            for (int i = 0; i < m; i++) {
                int r = rem.get(i);
                if (notes[i] == 1) {
                    change += 5 - r;           // notes only: 5 - r coins come back
                    coins += 5 - r;
                } else {
                    coins -= r;                // pay r coins, no change
                }
            }
            // Collect all the change first, then spend: the plan works if coins never go negative.
            if (coins >= 0 && (best < 0 || change < best)) best = change;
            int i = 0;                         // next set: add 1 to the binary number
            while (i < m && notes[i] == 1) notes[i++] = 0;
            if (i == m) break;                 // every set has been tried
            notes[i] = 1;
        }
        System.out.println(best);
    }
}
