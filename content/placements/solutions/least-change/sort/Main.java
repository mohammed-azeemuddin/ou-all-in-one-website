import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long c = sc.nextLong();
        List<Integer> rem = new ArrayList<>();
        long total = 0;
        for (int i = 0; i < n; i++) {
            int p = sc.nextInt();
            if (p % 5 != 0) { rem.add(p % 5); total += p % 5; }
        }
        // Each stall paid with notes only adds 5 coins to what we can spend (5 - r back, r not spent).
        long shortBy = total - c;                          // coins missing if every stall is paid exactly
        long k = Math.max(0, (shortBy + 4) / 5);           // stalls that must be paid with notes only
        // Give that job to the largest remainders: they return the fewest coins (5 - r).
        rem.sort(Collections.reverseOrder());
        long change = 0;
        for (int i = 0; i < k; i++) change += 5 - rem.get(i);
        System.out.println(change);
    }
}
