import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        String s = sc.next();
        long cash = sc.nextLong(), A = sc.nextLong(), B = sc.nextLong();
        final long MOD = 1000000007L;

        List<Integer> ones = new ArrayList<>(), zeros = new ArrayList<>();   // highest position first
        for (int i = 0; i < n; i++) (s.charAt(i) == '1' ? ones : zeros).add(i);
        int o = ones.size(), z = zeros.size();

        String best = s;
        // Try every number of swaps w and every number of flips f that we can pay for.
        for (int w = 0; w <= Math.min(o, z); w++) {
            if (w * A > cash) break;
            long mostFlips = Math.min(o - w, (cash - w * A) / B);
            for (int f = 0; f <= mostFlips; f++) {
                char[] t = s.toCharArray();
                for (int k = 0; k < w + f; k++) t[ones.get(k)] = '0';    // clear the top w + f ones
                for (int k = z - w; k < z; k++) t[zeros.get(k)] = '1';   // swapped 1s land on the lowest zeros
                String cand = new String(t);
                if (cand.compareTo(best) < 0) best = cand;   // same length, so string order = number order
            }
        }

        long value = 0;
        for (int i = 0; i < n; i++) value = (value * 2 + (best.charAt(i) - '0')) % MOD;
        System.out.println(value);
    }
}
