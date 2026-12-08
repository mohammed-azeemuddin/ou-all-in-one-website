import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        // Read the input with sc.nextInt() and print the answer with System.out.println.
        int n = sc.nextInt();
        long[] rating = new long[n];
        int[] topic = new int[n];
        for (int i = 0; i < n; i++) {
            rating[i] = sc.nextLong();
            topic[i] = sc.nextInt();
        }
        int k = sc.nextInt();
        int q = sc.nextInt();

        // Try every group of speakers. chosen[] counts up like a binary odometer.
        boolean[] chosen = new boolean[n];
        long best = 0;
        while (true) {
            int count = 0;
            long total = 0;
            HashMap<Integer, Integer> used = new HashMap<>();   // topic -> speakers chosen with it
            boolean ok = true;
            for (int i = 0; i < n; i++) {
                if (chosen[i]) {
                    count++;
                    total += rating[i];
                    int c = used.getOrDefault(topic[i], 0) + 1;
                    used.put(topic[i], c);
                    if (c > q) ok = false;
                }
            }
            if (ok && count <= k) best = Math.max(best, total);
            // Move to the next group.
            int i = n - 1;
            while (i >= 0 && chosen[i]) chosen[i--] = false;
            if (i < 0) break;        // tried every group
            chosen[i] = true;
        }
        System.out.println(best);
    }
}
